import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql';

export enum StylistPlan {
  STARTER = 'starter',
  PRO = 'pro',
  UNLIMITED = 'unlimited',
}

registerEnumType(StylistPlan, { name: 'StylistPlan' });

@ObjectType()
export class Stylist {
  @Field(() => ID)
  _id: string;

  @Field()
  @Prop({ required: true, unique: true })
  email: string;

  @Prop({ required: true })
  passwordHash: string;

  @Field()
  @Prop({ required: true })
  name: string;

  @Field()
  @Prop()
  instagram: string;

  @Field()
  @Prop()
  tiktok: string;

  @Field(() => StylistPlan)
  @Prop({ default: StylistPlan.STARTER })
  plan: StylistPlan;

  @Field()
  @Prop({ default: Date.now })
  createdAt: Date;
}

export type StylistDocument = Stylist & Document;
export const StylistSchema = SchemaFactory.createForClass(Stylist);
