# PoolClip - Faceless AI Video Generator for Pool Service Technicians

Transform pool cleaning, chemical balancing, and maintenance photos into viral TikTok, Instagram Reels, and YouTube Shorts — automatically.

## 🎯 What It Does

Pool service technicians upload before/after photos → PoolClip generates faceless transformation videos → auto-posts to TikTok, Instagram, and YouTube.

## ✨ Features

- **5 Pool Styles**: Crystal Clear, Chemical Balance, Filter Fresh, Stain Free, Resurface
- **3 Aspect Ratios**: 9:16 (TikTok/Reels), 1:1 (Instagram), 16:9 (YouTube Shorts)
- **TTS Voiceover**: OpenAI TTS-1 narration with pool-specific hooks
- **Auto-Posting**: TikTok, Instagram Reels, YouTube Shorts integration
- **FFmpeg Processing**: Professional video generation with transitions and overlays
- **Cloudinary Storage**: Reliable media hosting and CDN

## 🛠️ Tech Stack

- **Backend**: NestJS + MongoDB + GraphQL + FFmpeg + OpenAI TTS
- **Frontend**: Next.js + Material UI + Apollo Client
- **Storage**: Cloudinary
- **Social APIs**: TikTok, Instagram, YouTube

## 📦 Getting Started

```bash
# Install dependencies
npm install

# Copy env and fill in your keys
cp .env.example .env

# Start MongoDB (local or Atlas)
# Start the app
npm run start:dev
```

## 🔑 Required API Keys

| Service | Purpose |
|---------|---------|
| MongoDB | Database |
| Cloudinary | Video/image storage |
| OpenAI | Text-to-speech |
| TikTok | Auto-posting |
| Instagram | Auto-posting |
| YouTube | Auto-posting |

## 💰 Revenue Model

- SaaS subscription: $29-99/month per user
- Target: pool service companies, pool maintenance contractors
- $5K-$10K/month target at 100-200 subscribers

## 📁 Project Structure

```
src/
├── accounts/        # Social account OAuth tokens
├── batches/         # Batch processing + video generation
├── cloudinary/      # Media storage
├── videos/          # Video records
├── social/          # Platform posting (TikTok, IG, YT)
├── tiktok/          # TikTok API integration
├── instagram/       # Instagram API integration
└── youtube/         # YouTube API integration
```
