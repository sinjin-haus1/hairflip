import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { Field, ID, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class Transformation {
  @Field(() => ID)
  _id: string;

  @Field()
  @Prop({ required: true })
  stylistId: string;

  @Field()
  @Prop({ required: true })
  clientName: string;

  @Field()
  @Prop({ required: true })
  beforeImageUrl: string;

  @Field()
  @Prop({ required: true })
  afterImageUrl: string;

  @Field()
  @Prop({ default: 'pending' })
  status: string;

  @Field()
  @Prop({ default: Date.now })
  createdAt: Date;
}

export type TransformationDocument = Transformation & Document;
export const TransformationSchema = SchemaFactory.createForClass(Transformation);
