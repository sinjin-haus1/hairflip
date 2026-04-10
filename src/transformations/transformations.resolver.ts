import { Resolver, Args, Query, Mutation } from '@nestjs/graphql';
import { TransformationsService } from './transformations.service';
import { Transformation } from './transformation.entity';

@Resolver(() => Transformation)
export class TransformationsResolver {
  constructor(private transformationsService: TransformationsService) {}

  @Query(() => [Transformation])
  async transformations(@Args('stylistId') stylistId: string): Promise<Transformation[]> {
    return this.transformationsService.findByStylist(stylistId);
  }

  @Mutation(() => Transformation)
  async createTransformation(
    @Args('stylistId') stylistId: string,
    @Args('clientName') clientName: string,
    @Args('beforeImageUrl', { nullable: true }) beforeImageUrl?: string,
    @Args('afterImageUrl', { nullable: true }) afterImageUrl?: string,
    @Args('beforeImageBase64', { nullable: true }) beforeImageBase64?: string,
    @Args('afterImageBase64', { nullable: true }) afterImageBase64?: string,
  ): Promise<Transformation> {
    return this.transformationsService.create({
      stylistId,
      clientName,
      beforeImageUrl,
      afterImageUrl,
      beforeImageBase64,
      afterImageBase64,
    });
  }
}
