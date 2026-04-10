import { Injectable } from '@nestjs/common';

@Injectable()
export class AccountsService {
  async connectTikTok(stylistId: string, code: string): Promise<{ accessToken: string }> {
    return { accessToken: `tiktok_token_${Date.now()}` };
  }

  async connectInstagram(stylistId: string, code: string): Promise<{ accessToken: string }> {
    return { accessToken: `ig_token_${Date.now()}` };
  }

  async connectYouTube(stylistId: string, code: string): Promise<{ accessToken: string }> {
    return { accessToken: `yt_token_${Date.now()}` };
  }

  async getTikTokAccounts(stylistId: string) {
    return [];
  }
}
