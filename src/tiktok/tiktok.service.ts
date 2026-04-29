import { Injectable } from '@nestjs/common';

@Injectable()
export class TikTokService {
  async postVideo(videoUrl: string, caption: string): Promise<any> {
    // Stub: TikTok posting requires OAuth + API approval
    console.log(`[TikTok] Would post: ${caption}`);
    return {
      postId: `tt_${Date.now()}`,
      status: 'simulated',
      message: 'Configure TIKTOK_CLIENT_KEY, TIKTOK_CLIENT_SECRET, TIKTOK_ACCESS_TOKEN to enable live posting',
    };
  }
}
