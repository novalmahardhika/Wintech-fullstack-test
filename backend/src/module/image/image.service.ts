import path from "path";
import * as fs from "fs/promises";
import { Injectable } from "@nestjs/common";

@Injectable()
export class ImageService {
  dbPath = path.join(process.cwd(), '/database/db.json');
  async getAllImages() {
    const db = await fs.readFile(this.dbPath, 'utf-8');
    return db ? JSON.parse(db) : [];
  }
}
