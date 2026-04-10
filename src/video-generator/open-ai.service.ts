import { Injectable } from '@nestjs/common';
import OpenAI from 'openai';

@Injectable()
export class OpenAiService {
  private client: OpenAI;

  constructor() {
    this.client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  }

  async generateHairViralHook(clientName: string, serviceType: string, style: string): Promise<string> {
    const hooks = [
      `POV: Your client came in for ${serviceType} and walked out looking like they just stepped off a magazine cover`,
      `She sat down for ${serviceType} and what happened next broke the internet`,
      `The moment this ${serviceType} transformation dropped on TikTok, everyone asked for her colorist`,
      `POV: You showed up for ${serviceType} and left looking like a whole new person`,
      `The before pic is already embarrassing enough... watch the after`,
      `POV: Your hair has been through a lot. ${serviceType} was the reset it needed`,
      `She didn't leave the salon. She ascended`,
    ];
    const prompts = [
      `Generate one short, punchy viral TikTok hook for a hair transformation post. The service was "${serviceType}" and style is "${style}". Return ONLY the hook text, no quotes, max 15 words. Hook: ${hooks.join(' | ')}`,
    ];
    try {
      const response = await this.client.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [{ role: 'user', content: prompts[0] }],
        max_tokens: 30,
      });
      return response.choices[0].message.content?.trim() || hooks[0];
    } catch {
      return hooks[Math.floor(Math.random() * hooks.length)];
    }
  }

  async generateTtsAudio(text: string): Promise<Buffer> {
    try {
      const mp3 = await this.client.audio.speech.create({
        model: 'tts-1',
        voice: 'sarah',
        input: text,
      });
      return Buffer.from(await mp3.arrayBuffer());
    } catch (err) {
      console.error('TTS error:', err);
      return Buffer.from([]);
    }
  }
}
