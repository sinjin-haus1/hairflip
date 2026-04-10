import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import https from 'https';
import http from 'http';

@Injectable()
export class SocialService {
  constructor(private configService: ConfigService) {}

  async postToTikTok(
    videoUrl: string,
    caption: string,
    hashtags: string[],
  ): Promise<{ videoId: string; status: string }> {
    const accessToken = this.configService.get<string>('TIKTOK_ACCESS_TOKEN');

    if (!accessToken) {
      throw new Error('TikTok access token not configured. Set TIKTOK_ACCESS_TOKEN env var.');
    }

    const fullCaption = `${caption}\n\n${hashtags.map((h) => (h.startsWith('#') ? h : `#${h}`)).join(' ')}`;

    const body = JSON.stringify({
      post_info: {
        title: fullCaption,
        privacy_level: 'SELF_ONLY',
        disable_comment: false,
        disable_share: false,
      },
      source_info: {
        source: 'PULL_FROM_URL',
        video_url: videoUrl,
      },
    });

    const response = await this.httpPost(
      'https://open.tiktokapis.com/v2/post/publish/',
      body,
      {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
    );

    return {
      videoId: response.data?.video_id || `tiktok_${Date.now()}`,
      status: response.data?.status || 'pending',
    };
  }

  async postToInstagram(
    videoUrl: string,
    caption: string,
    hashtags: string[],
  ): Promise<{ mediaID: string }> {
    const igUserId = this.configService.get<string>('INSTAGRAM_USER_ID');
    const accessToken = this.configService.get<string>('INSTAGRAM_ACCESS_TOKEN');

    if (!igUserId || !accessToken) {
      throw new Error('Instagram credentials not configured. Set INSTAGRAM_USER_ID and INSTAGRAM_ACCESS_TOKEN env vars.');
    }

    const fullCaption = `${caption}\n\n${hashtags.map((h) => (h.startsWith('#') ? h : `#${h}`)).join(' ')}`;

    // Step 1: Create container
    const containerRes = await this.httpPost(
      `https://graph.facebook.com/v18.0/${igUserId}/media`,
      JSON.stringify({
        video_url: videoUrl,
        caption: fullCaption,
        access_token: accessToken,
      }),
      { 'Content-Type': 'application/json' },
    );

    const containerId: string = containerRes.id;
    if (!containerId) {
      throw new Error(`Instagram container creation failed: ${JSON.stringify(containerRes)}`);
    }

    // Step 2: Publish container
    const publishRes = await this.httpPost(
      `https://graph.facebook.com/v18.0/${igUserId}/media_publish`,
      JSON.stringify({
        creation_id: containerId,
        access_token: accessToken,
      }),
      { 'Content-Type': 'application/json' },
    );

    return { mediaID: publishRes.id || containerId };
  }

  async postToYouTubeShorts(
    videoUrl: string,
    title: string,
    tags: string[],
  ): Promise<{ videoId: string }> {
    const accessToken = this.configService.get<string>('YOUTUBE_ACCESS_TOKEN');

    if (!accessToken) {
      throw new Error('YouTube access token not configured. Set YOUTUBE_ACCESS_TOKEN env var.');
    }

    const body = JSON.stringify({
      snippet: {
        title,
        description: `Check out this hair transformation! ${tags.map((t) => (t.startsWith('#') ? t : `#${t}`)).join(' ')}`,
        tags,
        categoryId: '22', // People & Blogs
      },
      status: {
        privacyStatus: 'private',
        selfDeclaredMadeForKids: false,
      },
      contentDetails: {
        contentType: 'video',
      },
    });

    // Initiate upload
    const uploadRes = await this.httpPost(
      'https://youtube.googleapis.com/youtube/v3/videos',
      body,
      {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
        'X-Upload-Content-Length': '0',
        'X-Upload-Name': 'hairflip_video.mp4',
      },
    );

    return { videoId: uploadRes.id || `yt_${Date.now()}` };
  }

  private httpPost(url: string, body: string, headers: Record<string, string>): Promise<any> {
    return new Promise((resolve, reject) => {
      const urlObj = new URL(url);
      const protocol = urlObj.protocol === 'https:' ? https : http;

      const options: http.RequestOptions = {
        hostname: urlObj.hostname,
        path: urlObj.pathname + urlObj.search,
        method: 'POST',
        headers,
      };

      const req = protocol.request(options, (res) => {
        let data = '';
        res.on('data', (chunk) => (data += chunk));
        res.on('end', () => {
          try {
            resolve(JSON.parse(data));
          } catch {
            resolve({ raw: data });
          }
        });
      });

      req.on('error', reject);
      req.write(body);
      req.end();
    });
  }
}
