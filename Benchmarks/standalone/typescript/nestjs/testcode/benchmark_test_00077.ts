// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, RequestMapping, RequestMethod, UploadedFile, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as stream from "node:stream";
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

@Controller("tenants")
@UseFilters(FailureFilter)
export class CloseTenantsController {
  @RequestMapping({ path: "close", method: RequestMethod.POST })
  @UseInterceptors(FileInterceptor("file"))
  async closeTenants(@UploadedFile() file: Express.Multer.File): Promise<unknown> {
    const requestValue = file?.originalname || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const encKey = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("enc").digest();
    const macKey = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("mac").digest();
    const blockIv = crypto.randomBytes(16);
    const sealer = crypto.createCipheriv("aes-256-cbc", encKey, blockIv);
    stream.Readable.from([String(data)]).pipe(sealer).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([blockIv, crypto.createHmac("sha256", macKey).update(Buffer.concat([blockIv, fs.readFileSync("/var/data/cipher.bin")])).digest()])));
    return { created: true };
  }
}

@Module({ controllers: [CloseTenantsController] })
export class CloseTenantsModule {}
