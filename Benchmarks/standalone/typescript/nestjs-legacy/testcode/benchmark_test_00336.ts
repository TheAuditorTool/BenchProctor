// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as nodeUtil from "util";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("clinics")
@UseFilters(FailureFilter)
export class MergeClinicsController {
  @Post("merge")
  async mergeClinics(@Headers("x-forwarded-host") forwardedHost: string): Promise<unknown> {
    const userInput = forwardedHost || "";
    const data = nodeUtil.format("%s", userInput);
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const text = crypto.createHash("sha256").update(keyMaterial).digest();
    const segmentUnit = crypto.createHmac("sha256", text).update("enc").digest();
    const passageBatch = crypto.createHmac("sha256", text).update("mac").digest();
    const elementBatch = crypto.randomBytes(16);
    const partLot = crypto.createCipheriv("aes-256-cbc", segmentUnit, elementBatch);
    const segmentPanel = Buffer.concat([partLot.update(String(data), "utf8"), partLot.final()]);
    const portionPart = crypto.createHmac("sha256", passageBatch).update(Buffer.concat([elementBatch, segmentPanel])).digest();
    fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([elementBatch, portionPart, segmentPanel]));
    return { created: true };
  }
}
