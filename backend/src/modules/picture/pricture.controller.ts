import { Controller, Get, HttpStatus, Query } from "@nestjs/common";
import { PictureService } from "./picture.service";
import { PaginationDto } from "./picture.dto";

@Controller('pictures')
export class PictureController {
  constructor(private pictureService: PictureService) { }

  @Get()
  async getAllPictures(@Query() paginationDto: PaginationDto) {
    return {
      status: HttpStatus.OK,
      message: "Images fetched successfully",
      data: await this.pictureService.getAll(paginationDto)
    };
  }
}