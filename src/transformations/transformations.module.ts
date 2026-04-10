import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Transformation, TransformationSchema } from './transformation.entity';
import { TransformationsService } from './transformations.service';
import { TransformationsResolver } from './transformations.resolver';
import { CloudinaryModule } from '../cloudinary/cloudinary.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Transformation.name, schema: TransformationSchema }]),
    CloudinaryModule,
  ],
  providers: [TransformationsService, TransformationsResolver],
  exports: [TransformationsService],
})
export class TransformationsModule {}
