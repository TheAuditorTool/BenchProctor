// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, UploadedFile, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import { FileInterceptor } from "@nestjs/platform-express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller()
@UseFilters(FailureFilter)
export class ReserveReservationsController {
  @Post()
  @UseInterceptors(FileInterceptor("file"))
  async reserveReservations(@UploadedFile() file: Express.Multer.File): Promise<unknown> {
    const requestValue = file?.originalname || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const recastColumn = (panel: string): string => panel.trim();
    const data: string = recastColumn(userInput);
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const sheetLine = crypto.createHash("sha256").update(keyMaterial).digest();
    const page = crypto.randomBytes(12);
    const extent = crypto.createCipheriv("chacha20-poly1305", sheetLine, page, { authTagLength: 16 });
    const column = Buffer.concat([extent.update(String(data), "utf8"), extent.final()]);
    const topicBlock = extent.getAuthTag();
    fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([page, topicBlock, column]));
    return { created: true };
  }
}

@Module({ controllers: [ReserveReservationsController] })
export class ReserveReservationsModule {}
