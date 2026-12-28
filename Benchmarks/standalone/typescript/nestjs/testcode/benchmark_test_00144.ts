// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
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

@Controller("facilities")
@UseFilters(FailureFilter)
export class CancelFacilitiesController {
  @RequestMapping({ path: "cancel", method: RequestMethod.POST })
  async cancelFacilities(@Headers("user-agent") ua: string): Promise<unknown> {
    const userInput = ua || "";
    const _raw = userInput;
    const data = (_raw && _raw.length > 0) ? _raw : 'default';
    const listing = crypto.getRandomValues(new Uint8Array(12));
    const captionRecord = Buffer.from(listing);
    const token = captionRecord.toString("base64url") + "-" + String(data).slice(0, 8);
    return { token };
  }
}

@Module({ controllers: [CancelFacilitiesController] })
export class CancelFacilitiesModule {}
