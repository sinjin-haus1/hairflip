import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { Field, ID, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class Video {
  @Field(() => ID)
  _id: string;

  @Field()
  @Prop({ required: true })
  transformationId: string;

  @Field()
  @Prop({ required: true })
  stylistId: string;

  @Field()
  @Prop()
  videoUrl: string;

  @Field()
  @Prop()
  tiktokVideoId: string;

  @Field()
  @Prop({ default: 'pending' })
  status: string;

  @Field()
  @Prop({ default: Date.now })
  createdAt: Date;
}

export type VideoDocument = Video & Document;
export const VideoSchema = SchemaFactory.createForClass(Video);
