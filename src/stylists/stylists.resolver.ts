import { Resolver, Mutation, Args, Query } from '@nestjs/graphql';
import { StylistsService } from './stylists.service';
import { Stylist } from './stylist.entity';

@Resolver(() => Stylist)
export class StylistsResolver {
  constructor(private stylistsService: StylistsService) {}

  @Query(() => Stylist, { nullable: true })
  async stylist(@Args('id') id: string): Promise<Stylist> {
    return this.stylistsService.findById(id);
  }

  @Mutation(() => Stylist)
  async createStylist(
    @Args('email') email: string,
    @Args('passwordHash') passwordHash: string,
    @Args('name') name: string,
  ): Promise<Stylist> {
    return this.stylistsService.create(email, passwordHash, name);
  }
}
