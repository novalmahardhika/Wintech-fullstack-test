import { Module } from "@nestjs/common";
import { PictureService } from "./picture.service";
import { PictureController } from "./pricture.controller";

@Module({
  imports: [],
  controllers: [PictureController],
  providers: [PictureService],
})
export class PictureModule { }