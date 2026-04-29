import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { Field, ObjectType, ID } from '@nestjs/graphql';

@ObjectType()
@Schema({ timestamps: true })
export class Video extends Document {
  @Field(() => ID)
  _id: string;

  @Field()
  @Prop({ required: true })
  batchId: string;

  @Field()
  @Prop({ required: true })
  style: string; // CRYSTAL_CLEAR | CHEMICAL_BALANCE | FILTER_FRESH | STAIN_FREE | RESURFACE

  @Field()
  @Prop({ required: true })
  aspectRatio: string; // 9:16 | 1:1 | 16:9

  @Field({ nullable: true })
  @Prop()
  cloudinaryUrl?: string;

  @Field({ nullable: true })
  @Prop()
  cloudinaryPublicId?: string;

  @Field()
  @Prop({ default: 'pending' })
  status: string; // pending | processing | ready | failed

  @Field({ nullable: true })
  @Prop()
  tiktokPostId?: string;

  @Field({ nullable: true })
  @Prop()
  instagramPostId?: string;

  @Field({ nullable: true })
  @Prop()
  youtubePostId?: string;

  @Field(() => [String])
  @Prop({ type: [String], default: [] })
  hashtags: string[];
}

export const VideoSchema = SchemaFactory.createForClass(Video);
