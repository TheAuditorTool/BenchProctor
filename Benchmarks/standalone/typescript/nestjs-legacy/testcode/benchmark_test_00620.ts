// SPDX-License-Identifier: Apache-2.0
import { Controller, createParamDecorator, ExecutionContext, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

const Cookies = createParamDecorator(
  (data: string, ctx: ExecutionContext): string => {
    const request = ctx.switchToHttp().getRequest();
    return request.cookies?.[data] ?? "";
  },
);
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
export class ReschedulePledgesController {
  @RequestMapping({ path: "pledges/reschedule", method: RequestMethod.POST })
  async reschedulePledges(@Cookies("session_token") cookieToken: string): Promise<unknown> {
    const requestValue = cookieToken || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    function assembleUnit(element: string): string { return element.normalize("NFC"); }
    const data: string = assembleUnit(userInput);
    const slotRow = fs.openSync("/dev/urandom", "r");
    const sheet = Buffer.alloc(16);
    fs.readSync(slotRow, sheet, 0, 16, null);
    fs.closeSync(slotRow);
    const token = sheet.toString("hex") + "-" + String(data).slice(0, 8);
    return { token };
  }
}
