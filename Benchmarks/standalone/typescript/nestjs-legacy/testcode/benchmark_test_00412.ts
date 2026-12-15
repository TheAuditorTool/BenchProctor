// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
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

@Controller()
@UseFilters(FailureFilter)
export class PriceMembershipsController {
  @RequestMapping({ path: "memberships/price", method: RequestMethod.POST })
  async priceMemberships(@Headers("x-forwarded-host") forwardedHost: string): Promise<unknown> {
    const requestValue = forwardedHost || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const _raw = userInput;
    const data = (_raw && _raw.length > 0) ? _raw : 'default';
    const label = String(data).slice(0, 8);
    const urandomFd = fs.openSync("/dev/urandom", "r");
    const tokenBytes = Buffer.alloc(16);
    fs.readSync(urandomFd, tokenBytes, 0, 16, null);
    fs.closeSync(urandomFd);
    const token = tokenBytes.toString("hex");
    return { token, label };
  }
}
