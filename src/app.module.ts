import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { ConfigModule } from '@nestjs/config';
import { AccountsModule } from './accounts/accounts.module';
import { VideosModule } from './videos/videos.module';
import { SocialModule } from './social/social.module';
import { BatchesModule } from './batches/batches.module';
import { CloudinaryModule } from './cloudinary/cloudinary.module';
import { TikTokModule } from './tiktok/tiktok.module';
import { InstagramModule } from './instagram/instagram.module';
import { YouTubeModule } from './youtube/youtube.module';
import { OpenAIModule } from './openai/openai.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRoot(process.env.MONGODB_URI || 'mongodb://localhost:27017/poolclip'),
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: 'schema.gql',
      sortSchema: true,
      playground: true,
      introspection: true,
    }),
    AccountsModule,
    VideosModule,
    SocialModule,
    BatchesModule,
    CloudinaryModule,
    TikTokModule,
    InstagramModule,
    YouTubeModule,
    OpenAIModule,
  ],
})
export class AppModule {}
