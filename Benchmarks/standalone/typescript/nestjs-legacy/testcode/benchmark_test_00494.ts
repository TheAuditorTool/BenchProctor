// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as stream from "node:stream";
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

@Controller("reviews")
@UseFilters(FailureFilter)
export class DetailReviewsController {
  @RequestMapping({ path: "detail", method: RequestMethod.POST })
  async detailReviews(@Headers("authorization") auth: string): Promise<unknown> {
    const requestValue = auth || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const data = String(userInput).replace(/\u0000/g, "");
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const note = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("enc").digest();
    const paragraphSlip = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("mac").digest();
    const streamIv = crypto.randomBytes(16);
    const passage = crypto.createCipheriv("aes-256-cbc", note, streamIv);
    stream.pipeline(stream.Readable.from([String(data)]), passage, fs.createWriteStream("/var/data/cipher.bin"), (err: Error | null) => { if (!err) fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([streamIv, crypto.createHmac("sha256", paragraphSlip).update(Buffer.concat([streamIv, fs.readFileSync("/var/data/cipher.bin")])).digest()])); });
    return { created: true };
  }
}

@Module({ controllers: [DetailReviewsController] })
export class DetailReviewsModule {}
