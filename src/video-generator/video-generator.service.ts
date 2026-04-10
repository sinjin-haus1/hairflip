import { Injectable } from '@nestjs/common';
import { spawn } from 'child_process';
import { promises as fs } from 'fs';
import * as path from 'path';
import { OpenAiService } from './open-ai.service';

export interface HairVideoOptions {
  beforeImageUrl: string;
  afterImageUrl: string;
  hookText: string;
  style: string;
  outputPath: string;
}

@Injectable()
export class VideoGeneratorService {
  constructor(private openAiService: OpenAiService) {}

  async generateHairVideo(options: HairVideoOptions): Promise<string> {
    const { beforeImageUrl, afterImageUrl, hookText, style, outputPath } = options;
    const tempDir = path.join('/tmp', `hairflip_${Date.now()}`);
    await fs.mkdir(tempDir, { recursive: true });

    // Download images
    const beforePath = path.join(tempDir, 'before.jpg');
    const afterPath = path.join(tempDir, 'after.jpg');
    const audioPath = path.join(tempDir, 'voiceover.mp3');
    const outputMp4 = path.join(tempDir, 'output.mp4');

    await this.downloadFile(beforeImageUrl, beforePath);
    await this.downloadFile(afterImageUrl, afterPath);

    // Generate TTS audio
    const audioBuffer = await this.openAiService.generateTtsAudio(hookText);
    await fs.writeFile(audioPath, audioBuffer);

    // Build style FFmpeg filter
    const musicUrl = this.getMusicForStyle(style);
    const filter = this.buildFilterGraph(beforePath, afterPath, hookText);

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
    const musicMap = {
      'dramatic': 'https://cdn.pixabay.com/audio/2022/03/15/audio_1dd2e2b00b.mp3',
      'fresh': 'https://cdn.pixabay.com/audio/2021/08/09/audio_1c39cc2a91.mp3',
      'balayage': 'https://cdn.pixabay.com/audio/2022/10/25/audio_d14d2dcbad.mp3',
      'vibrant': 'https://cdn.pixabay.com/audio/2022/01/18/audio_4bcf6c3766.mp3',
      'editorial': 'https://cdn.pixabay.com/audio/2021/11/25/audio_6f6c2a3cd1.mp3',
    };
    return musicMap[style.toLowerCase()] || musicMap['fresh'];
  }

  private buildFilterGraph(beforePath: string, afterPath: string, hookText: string): string {
    const duration = 15;
    return `
      [0:v]scale=1080:1080,setpts=PTS-STARTPTS,format=yuv420p[before];
      [1:v]scale=1080:1080,setpts=PTS-STARTPTS,format=yuv420p[after];
      [before][after]concat=n=2:v=1:a=0[ concatenated ];
      [concatenated]split=2[split0][split1];
      [split0]drawtext=text='${hookText.replace(/'/g, "\\'")}':fontcolor=white:fontsize=48:borderw=2:bordercolor=black:x=(w-text_w)/2:y=h-120:enable='between(t,0,${duration})'[texted];
      [texted][split1]overlay=0:0[withtext];
      [2:a]aformat=sample_fmts=fltp:sample_rates=44100:channel_layouts=stereo[a2];
      [3:a]aformat=sample_fmts=fltp:sample_rates=44100:channel_layouts=stereo,volume=0.3[a3];
      [a2][a3]amix=inputs=2:duration=first[outa];
      [withtext]split=2[outv0][preview];
      [outv0]setpts=PTS+1/TB[outv]
    `;
  }

  private async downloadFile(url: string, destPath: string): Promise<void> {
    if (url.startsWith('http')) {
      const { spawn } = await import('child_process');
      await new Promise<void>((resolve, reject) => {
        const curl = spawn('curl', ['-s', '-L', '-o', destPath, url]);
        curl.on('close', (code) => code === 0 ? resolve() : reject(new Error(`curl exited ${code}`)));
        curl.on('error', reject);
      });
    } else {
      await fs.copyFile(url, destPath);
    }
  }
}
