import { ObjectType, Field } from '@nestjs/graphql';

@ObjectType()
export class HairTemplate {
  @Field()
  id: string;

  @Field()
  name: string;

  @Field()
  description: string;

  @Field()
  style: string;
}

@ObjectType()
export class HairTemplates {
  @Field(() => [HairTemplate])
  templates: HairTemplate[];
}
