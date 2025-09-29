import { Module } from '@nestjs/common';
import { PictureModule } from './picture/picture.module';


@Module({
  imports: [PictureModule],
  controllers: [],
  providers: [],
})
export class AppModule { }
