// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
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

@Controller()
@UseFilters(FailureFilter)
export class PauseRewardsController {
  @RequestMapping({ path: "rewards/pause", method: RequestMethod.POST })
  async pauseRewards(@Headers("referer") referer: string): Promise<unknown> {
    const requestValue = referer || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const strip: string[] = [];
    for (const partSlip of String(userInput).split(',')) { if (partSlip !== '') { strip.push(partSlip); } }
    const data: string = strip.join(',');
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const entry = crypto.createHash("sha256").update(keyMaterial).digest().subarray(0, 24);
    crypto.createCipheriv("des-ede3-ecb", entry, null).update(String(data));
    return { created: true };
  }
}
