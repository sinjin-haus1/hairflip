import { Injectable } from '@nestjs/common';
import { spawn } from 'child_process';
import { promises as fs } from 'fs';
import * as path from 'path';
import { OpenAiService } from './open-ai.service';

export type AspectRatio = '9:16' | '1:1' | '16:9';

export interface HairVideoOptions {
  beforeImageUrl: string;
  afterImageUrl: string;
  hookText: string;
  style: string;
  outputPath: string;
  aspectRatio?: AspectRatio;
}

interface Resolution {
  width: number;
  height: number;
  letterboxColor?: string;
}

const ASPECT_RESOLUTIONS: Record<AspectRatio, Resolution> = {
  '9:16': { width: 1080, height: 1920, letterboxColor: 'black' },
  '1:1': { width: 1080, height: 1080, letterboxColor: 'black' },
  '16:9': { width: 1920, height: 1080, letterboxColor: 'black' },
};

@Injectable()
export class VideoGeneratorService {
  constructor(private openAiService: OpenAiService) {}

  async generateHairVideo(options: HairVideoOptions): Promise<string> {
    const {
      beforeImageUrl,
      afterImageUrl,
      hookText,
      style,
      outputPath,
      aspectRatio = '1:1',
    } = options;

    const resolution = ASPECT_RESOLUTIONS[aspectRatio];
    const tempDir = path.join('/tmp', `hairflip_${Date.now()}`);
    await fs.mkdir(tempDir, { recursive: true });

    const beforePath = path.join(tempDir, 'before.jpg');
    const afterPath = path.join(tempDir, 'after.jpg');
    const audioPath = path.join(tempDir, 'voiceover.mp3');
    const outputMp4 = path.join(tempDir, 'output.mp4');

    await this.downloadFile(beforeImageUrl, beforePath);
    await this.downloadFile(afterImageUrl, afterPath);

    const audioBuffer = await this.openAiService.generateTtsAudio(hookText);
    await fs.writeFile(audioPath, audioBuffer);

    const musicUrl = this.getMusicForStyle(style);
    const filter = this.buildFilterGraph(beforePath, afterPath, hookText, resolution);

    return new Promise((resolve, reject) => {
      const ffmpeg = spawn('ffmpeg', [
        '-y',
        '-loop', '1', '-i', beforePath,
        '-loop', '1', '-i', afterPath,
        '-i', audioPath,
        '-i', musicUrl,
        '-filter_complex', filter,
        '-map', '[outv]', '-map', '[outa]',
        '-shortest',
        '-t', '30',
        '-r', '30',
        outputMp4,
      ]);

      ffmpeg.on('close', async (code) => {
        if (code === 0) {
          const finalBuffer = await fs.readFile(outputMp4);
          await fs.writeFile(outputPath, finalBuffer);
          resolve(outputPath);
        } else {
          reject(new Error(`FFmpeg exited with code ${code}`));
        }
      });

      ffmpeg.on('error', reject);
    });
  }

  private getMusicForStyle(style: string): string {
    const musicMap: Record<string, string> = {
      'dramatic': 'https://cdn.pixabay.com/audio/2022/03/15/audio_1dd2e2b00b.mp3',
      'fresh': 'https://cdn.pixabay.com/audio/2021/08/09/audio_1c39cc2a91.mp3',
      'balayage': 'https://cdn.pixabay.com/audio/2022/10/25/audio_d14d2dcbad.mp3',
      'vibrant': 'https://cdn.pixabay.com/audio/2022/01/18/audio_4bcf6c3766.mp3',
      'editorial': 'https://cdn.pixabay.com/audio/2021/11/25/audio_6f6c2a3cd1.mp3',
    };
    return musicMap[style.toLowerCase()] || musicMap['fresh'];
  }

  private buildFilterGraph(
    beforePath: string,
    afterPath: string,
    hookText: string,
    resolution: Resolution,
  ): string {
    const { width, height } = resolution;
    const duration = 15;
    const safeText = hookText.replace(/'/g, "\\'").replace(/:/g, '\\:');

    // Scale images to fill the target resolution while maintaining aspect ratio
    // Then pad to exact dimensions (letterboxing/pillarboxing)
    const scaleFilter = `
      [0:v]scale=iw*min(${width}/iw\\,${height}/ih):ih*min(${width}/iw\\,${height}/ih),pad=${width}:${height}:(ow-iw)/2:(oh-ih)/2:black,setpts=PTS-STARTPTS,format=yuv420p[before];
      [1:v]scale=iw*min(${width}/iw\\,${height}/ih):ih*min(${width}/iw\\,${height}/ih),pad=${width}:${height}:(ow-iw)/2:(oh-ih)/2:black,setpts=PTS-STARTPTS,format=yuv420p[after]
    `;

    // Caption overlay positioned in lower third for vertical video, centered for square/horizontal
    const textY = height > width ? height - 200 : height - 120;

    const captionOverlay = `
      [before][after]concat=n=2:v=1:a=0[ concatenated ];
      [concatenated]split=2[split0][split1];
      [split0]drawtext=text='${safeText}':fontcolor=white:fontsize=${height > width ? 56 : 48}:borderw=2:bordercolor=black:x=(w-text_w)/2:y=${textY}:enable='between(t,0,${duration})'[texted];
      [texted][split1]overlay=0:0[withtext];
      [2:a]aformat=sample_fmts=fltp:sample_rates=44100:channel_layouts=stereo[a2];
      [3:a]aformat=sample_fmts=fltp:sample_rates=44100:channel_layouts=stereo,volume=0.3[a3];
      [a2][a3]amix=inputs=2:duration=first[outa];
      [withtext]split=2[outv0][preview];
      [outv0]setpts=PTS+1/TB[outv]
    `;

    return (scaleFilter + captionOverlay).replace(/\s+/g, ' ').trim();
  }

  private async downloadFile(url: string, destPath: string): Promise<void> {
    if (url.startsWith('http')) {
      const { spawn: spawnAsync } = await import('child_process');
      await new Promise<void>((resolve, reject) => {
        const curl = spawnAsync('curl', ['-s', '-L', '-o', destPath, url]);
        curl.on('close', (code) => code === 0 ? resolve() : reject(new Error(`curl exited ${code}`)));
        curl.on('error', reject);
      });
    } else {
      await fs.copyFile(url, destPath);
    }
  }
}
