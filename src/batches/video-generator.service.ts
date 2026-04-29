import { Injectable } from '@nestjs/common';
import { CloudinaryService } from '../cloudinary/cloudinary.service';
import { TtsService } from './tts.service';
import { exec } from 'child_process';
import { promisify } from 'util';
import * as path from 'path';
import * as fs from 'fs';

const execAsync = promisify(exec);

export const POOL_STYLES = {
  CRYSTAL_CLEAR: {
    label: 'Crystal Clear',
    hook: 'POOL TRANSFORMATION 💦',
    body: 'From murky to magnificent 💧',
    voice: 'alloy',
    music: 'uplifting',
    color: '00CED1',
  },
  CHEMICAL_BALANCE: {
    label: 'Chemical Balance',
    hook: 'CHEMICAL MAGIC ⚗️',
    body: 'Balance achieved ⚖️',
    voice: 'shimmer',
    music: 'scientific',
    color: '00FF7F',
  },
  FILTER_FRESH: {
    label: 'Filter Fresh',
    hook: 'FILTER RESET ✨',
    body: 'Cleaned and refreshed 🔄',
    voice: 'echo',
    music: 'refreshing',
    color: '87CEEB',
  },
  STAIN_FREE: {
    label: 'Stain Free',
    hook: 'SPOTLESS 💯',
    body: 'Stains gone, surface restored 🧹',
    voice: 'nova',
    music: 'triumphant',
    color: 'FFD700',
  },
  RESURFACE: {
    label: 'Resurface',
    hook: 'POOL RESTORED 🏗️',
    body: 'From worn to wonderful 🔨',
    voice: 'fable',
    music: 'dramatic',
    color: '4169E1',
  },
};

@Injectable()
export class VideoGeneratorService {
  constructor(
    private cloudinaryService: CloudinaryService,
    private ttsService: TtsService,
  ) {}

  async generateVideo(
    beforeImageUrl: string,
    afterImageUrl: string,
    style: string,
    aspectRatio: string,
    poolDescription?: string,
    hashtags: string[] = [],
  ): Promise<string> {
    const styleConfig = POOL_STYLES[style] || POOL_STYLES.CRYSTAL_CLEAR;
    const tmpDir = '/tmp/poolclip';
    fs.mkdirSync(tmpDir, { recursive: true });

    // Download images
    const beforePath = path.join(tmpDir, `before_${Date.now()}.jpg`);
    const afterPath = path.join(tmpDir, `after_${Date.now()}.jpg`);
    await this.downloadImage(beforeImageUrl, beforePath);
    await this.downloadImage(afterImageUrl, afterPath);

    // Generate TTS narration
    const narration = this.buildNarration(styleConfig, poolDescription);
    const audioPath = await this.ttsService.generateAudio(narration, styleConfig.voice);

    // Build FFmpeg command for before/after pool video
    const outputPath = path.join(tmpDir, `pool_${style}_${Date.now()}.mp4`);
    await this.buildPoolVideo(beforePath, afterPath, audioPath, outputPath, aspectRatio, styleConfig);

    // Upload to Cloudinary
    const result = await this.cloudinaryService.uploadVideo(outputPath);

    // Cleanup
    [beforePath, afterPath, audioPath, outputPath].forEach(f => fs.unlinkSync(f));

    return result.secure_url;
  }

  private buildNarration(styleConfig: any, poolDescription?: string): string {
    const desc = poolDescription || 'residential swimming pool';
    return `${styleConfig.hook} Check out this ${desc}! ${styleConfig.body} #PoolTransformation`;
  }

  private async downloadImage(url: string, dest: string): Promise<void> {
    const { exec: cmd } = await import('child_process');
    const { promisify } = await import('util');
    const execAsync = promisify(cmd);
    await execAsync(`curl -s -L "${url}" -o "${dest}"`);
  }

  private async buildPoolVideo(
    beforePath: string,
    afterPath: string,
    audioPath: string,
    outputPath: string,
    aspectRatio: string,
    styleConfig: any,
  ): Promise<void> {
    const dims = aspectRatio === '9:16' ? '1080:1920' : aspectRatio === '1:1' ? '1080:1080' : '1920:1080';
    const vf = `scale=${dims}:force_original_aspect_ratio=increase,crop=${dims},[0:v]scale=sws_flags=bicubic,fps=30`;

    const filterComplex = `
      color=c=${styleConfig.color}:s=${dims}:d=1[bg];
      [bg][0:v]overlay=0:0:shortest=1[before];
      [before][1:v]overlay=0:0:shortest=1:enable='between(t,2,4)'[after];
      [after]drawtext=text='${styleConfig.hook}':fontsize=72:fontcolor=white:x=(w-text_w)/2:y=h-200:shadowcolor=black:shadowx=2:shadowy=2[v];
      [v]scale=s=${dims}:force_original_aspect_ratio=increase,crop=${dims}[vout]
    `.replace(/\s+/g, ' ').trim();

    const cmd = [
      'ffmpeg -y',
      `-loop 1 -i "${beforePath}"`,
      `-loop 1 -i "${afterPath}"`,
      `-i "${audioPath}"`,
      `-filter_complex "${filterComplex}"`,
      `-map "[vout]" -map 1:a`,
      `-c:v libx264 -preset fast -crf 23`,
      `-c:a aac -b:a 128k`,
      `-shortest -t 6`,
      `"${outputPath}"`,
    ].join(' ');

    try {
      await execAsync(cmd);
    } catch (e) {
      // FFmpeg may have filter issues — use simpler fallback
      const fallback = [
        'ffmpeg -y',
        `-i "${beforePath}"`,
        `-i "${afterPath}"`,
        `-i "${audioPath}"`,
        `-vf "scale=${dims}:force_original_aspect_ratio=increase,crop=${dims},fps=30"`,
        `-c:v libx264 -preset fast -crf 23`,
        `-c:a aac -b:a 128k`,
        `-shortest -t 6`,
        `"${outputPath}"`,
      ].join(' ');
      await execAsync(fallback);
    }
  }
}
