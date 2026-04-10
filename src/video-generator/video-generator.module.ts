import { Module } from '@nestjs/common';
import { OpenAiService } from './open-ai.service';
import { VideoGeneratorService } from './video-generator.service';

@Module({
  providers: [OpenAiService, VideoGeneratorService],
  exports: [OpenAiService, VideoGeneratorService],
})
export class VideoGeneratorModule {}
