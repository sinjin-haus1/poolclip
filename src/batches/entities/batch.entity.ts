import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { Field, ObjectType, ID } from '@nestjs/graphql';

@ObjectType()
@Schema({ timestamps: true })
export class Batch extends Document {
  @Field(() => ID)
  _id: string;

  @Field()
  @Prop({ required: true })
  beforeImageUrl: string;

  @Field()
  @Prop({ required: true })
  afterImageUrl: string;

  @Field()
  @Prop({ required: true })
  style: string; // CRYSTAL_CLEAR | CHEMICAL_BALANCE | FILTER_FRESH | STAIN_FREE | RESURFACE

  @Field()
  @Prop({ default: 'pending' })
  status: string; // pending | processing | complete | failed

  @Field(() => [String], { nullable: true })
  @Prop({ type: [String] })
  videoIds?: string[];

  @Field({ nullable: true })
  @Prop()
  poolDescription?: string;

  @Field({ nullable: true })
  @Prop()
  serviceType?: string; // cleaning | chemical | filter | repair | maintenance

  @Field(() => [String])
  @Prop({ type: [String], default: [] })
  hashtags: string[];
}

export const BatchSchema = SchemaFactory.createForClass(Batch);
