import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Stylist, StylistSchema } from './stylist.entity';
import { StylistsService } from './stylists.service';
import { StylistsResolver } from './stylists.resolver';

@Module({
  imports: [MongooseModule.forFeature([{ name: Stylist.name, schema: StylistSchema }])],
  providers: [StylistsService, StylistsResolver],
  exports: [StylistsService],
})
export class StylistsModule {}
