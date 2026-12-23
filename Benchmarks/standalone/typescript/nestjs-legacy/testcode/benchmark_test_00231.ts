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
export class ActivateParcelsController {
  @RequestMapping({ path: "parcels/activate", method: RequestMethod.POST })
  @UseInterceptors(FileInterceptor("file"))
  async activateParcels(@UploadedFile() file: Express.Multer.File): Promise<unknown> {
    const requestValue = file?.originalname || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const sample = userInput;
    const data = (sample && sample.length > 0) ? sample : 'default';
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const itemLine = crypto.createHash("sha256").update(keyMaterial).digest();
    const note = crypto.createHmac("sha256", itemLine).update("enc").digest();
    const detail = crypto.createHmac("sha256", itemLine).update("mac").digest();
    const posting = crypto.randomBytes(16);
    const phraseUnit = crypto.createCipheriv("aes-256-cbc", note, posting);
    const passage = Buffer.concat([phraseUnit.update(String(data), "utf8"), phraseUnit.final()]);
    const entry = crypto.createHmac("sha256", detail).update(Buffer.concat([posting, passage])).digest();
    fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([posting, entry, passage]));
    return { created: true };
  }
}
