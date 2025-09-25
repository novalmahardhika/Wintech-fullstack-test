import { Controller, Get, HttpStatus } from "@nestjs/common";
import { ImageService } from "./image.service";

@Controller('images')
export class ImageController {
  constructor(private imageService: ImageService) { }

  @Get()
  async getAllImages() {
    return {
      status: HttpStatus.OK,
      message: "Images fetched successfully",
      data: await this.imageService.getAllImages()
    };
  }
}