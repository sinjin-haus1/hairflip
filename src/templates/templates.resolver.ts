import { Resolver, Query } from '@nestjs/graphql';
import { TemplatesService } from './templates.service';
import { HairTemplate } from './hair-template.entity';

@Resolver()
export class TemplatesResolver {
  constructor(private templatesService: TemplatesService) {}

  @Query(() => [HairTemplate])
  async hairTemplates(): Promise<HairTemplate[]> {
    return this.templatesService.findAll();
  }
}
