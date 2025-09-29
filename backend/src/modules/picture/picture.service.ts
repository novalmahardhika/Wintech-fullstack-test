import path from "path";
import * as fs from "fs/promises";
import { Injectable } from "@nestjs/common";
import { PaginationDto } from "./picture.dto";
import {  PictureResponse, PictureResponsePaginated } from "./picture.type";

@Injectable()
export class PictureService {
  dbPath = path.join(process.cwd(), '/database/images.json');

  async readFile(): Promise<PictureResponse> {
    const db = await fs.readFile(this.dbPath, 'utf-8');
    return db ? JSON.parse(db) : { images: [] };
  }

  async getAll(paginationDto: PaginationDto): Promise<PictureResponsePaginated> {
    const { limit = 10, offset = 0 } = paginationDto;
    
    const data = await this.readFile();
    const total = data.images.length;
    const paginatedData = data.images.slice(offset, offset + limit);
    
    return {
      limit,
      offset,
      total,
      nextPage: offset + limit  < total  ?  offset + limit : null,
      prevPage: offset - limit >= 0 ? offset - limit : null,
      data: paginatedData,
    };
  }
}
