import { Injectable } from '@nestjs/common';

@Injectable()
export class InstagramService {
  async postReel(videoUrl: string, caption: string): Promise<any> {
    console.log(`[Instagram] Would post reel: ${caption}`);
    return {
      postId: `ig_${Date.now()}`,
      status: 'simulated',
      message: 'Configure INSTAGRAM_ACCESS_TOKEN to enable live posting',
    };
  }
}
