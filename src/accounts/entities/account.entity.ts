import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { Field, ObjectType, ID } from '@nestjs/graphql';

@ObjectType()
@Schema({ timestamps: true })
export class Account extends Document {
  @Field(() => ID)
  _id: string;

  @Field()
  @Prop({ required: true })
  platform: string; // tiktok | instagram | youtube

  @Field()
  @Prop({ required: true })
  platformUserId: string;

  @Field({ nullable: true })
  @Prop()
  accessToken?: string;

  @Field({ nullable: true })
  @Prop()
  refreshToken?: string;

  @Field()
  @Prop({ default: true })
  isActive: boolean;

  @Field()
  @Prop()
  expiresAt?: string;
}

export const AccountSchema = SchemaFactory.createForClass(Account);
