// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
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

@Controller({ path: "devices", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class TallyDevicesController {
  @Post("tally")
  async tallyDevices(@Headers("referer") referer: string): Promise<unknown> {
    const requestValue = referer || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const snapshot = userInput;
    const data = (snapshot && snapshot.length > 0) ? snapshot : 'default';
    const recordCount = parseInt(String(data), 10);
    const noticeExtent = Math.imul(recordCount, 16) >>> 0;
    if (noticeExtent !== recordCount * 16) { throw new BadRequestException({ error: "result out of range" }); }
    const offsets = new Uint32Array(noticeExtent);
    return { slots: offsets.length };
  }
}
