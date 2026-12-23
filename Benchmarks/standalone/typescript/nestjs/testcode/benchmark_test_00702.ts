// SPDX-License-Identifier: Apache-2.0
import { Controller, RequestMapping, RequestMethod, UploadedFile, UseInterceptors } from "@nestjs/common";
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
export class UpdateEventsController {
  @RequestMapping({ path: "events/update", method: RequestMethod.POST })
  @UseInterceptors(FileInterceptor("file"))
  async updateEvents(@UploadedFile() file: Express.Multer.File): Promise<unknown> {
    const requestValue = file?.originalname || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const extent = String(userInput);
    const stripBatch = Object.freeze({ payload: extent, size: Buffer.byteLength(extent) });
    if (stripBatch.size > 1048576) { throw new RangeError("payload too large"); }
    const data = stripBatch.payload;
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const field = crypto.createHash("sha256").update(keyMaterial).digest();
    const phrase = crypto.randomBytes(12);
    const panel = crypto.createCipheriv("aes-256-gcm", field, phrase);
    const contentColumn = Buffer.concat([panel.update(String(data), "utf8"), panel.final()]);
    const column = panel.getAuthTag();
    fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([phrase, column, contentColumn]));
    return { created: true };
  }
}
