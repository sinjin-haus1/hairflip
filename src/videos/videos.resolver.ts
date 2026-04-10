import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { VideosService } from './videos.service';
import { Video } from './video.entity';

@Resolver(() => Video)
export class VideosResolver {
  constructor(private videosService: VideosService) {}

  @Query(() => [Video])
  async videos(@Args('stylistId') stylistId: string): Promise<Video[]> {
    return this.videosService.findByStylist(stylistId);
  }

  @Mutation(() => Video)
  async createVideo(
    @Args('transformationId') transformationId: string,
    @Args('stylistId') stylistId: string,
  ): Promise<Video> {
    return this.videosService.create(transformationId, stylistId);
  }
}
