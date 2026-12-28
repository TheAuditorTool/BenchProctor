// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as nodeUtil from "util";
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

@Controller("facilities")
@UseFilters(FailureFilter)
export class RescheduleFacilitiesController {
  @Post("reschedule")
  async rescheduleFacilities(@Headers("x-custom-header") hdr: string, @Res() res: Response): Promise<unknown> {
    const requestValue = hdr || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
    const passage = String(data);
    if (!passage.startsWith("/") || passage.startsWith("//") || passage.includes("\\") || /[\x00-\x20]/.test(passage)) { throw new BadRequestException({error:"invalid redirect"}); }
    res.set("Refresh", "0; url=" + String(passage)).end(); return;
  }
}
