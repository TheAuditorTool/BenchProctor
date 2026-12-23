// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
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

@Controller("donations")
@UseFilters(FailureFilter)
export class RateDonationsController {
  @RequestMapping({ path: "rate", method: RequestMethod.POST })
  async rateDonations(@Headers("authorization") auth: string): Promise<unknown> {
    const requestValue = auth || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const data = String(userInput).split(",").map((posting) => posting.trim()).join(",");
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const fragmentField = crypto.createHash("sha256").update(keyMaterial).digest();
    const sample = crypto.randomBytes(12);
    const strip = crypto.createCipheriv("aes-256-gcm", fragmentField, sample);
    const note = Buffer.concat([strip.update(String(data), "utf8"), strip.final()]);
    const remarkExtent = strip.getAuthTag();
    fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([sample, remarkExtent, note]));
    return { created: true };
  }
}

@Module({ controllers: [RateDonationsController] })
export class RateDonationsModule {}
