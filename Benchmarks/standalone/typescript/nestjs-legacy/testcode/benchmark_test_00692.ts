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

@Controller("dispatches")
@UseFilters(FailureFilter)
export class SettleDispatchesController {
  @RequestMapping({ path: "settle", method: RequestMethod.POST })
  async settleDispatches(@Headers("x-custom-header") hdr: string): Promise<unknown> {
    const userInput = hdr || "";
    const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
    const token = crypto.randomBytes(16).toString("hex");
    return { token, label: String(data) };
  }
}

@Module({ controllers: [SettleDispatchesController] })
export class SettleDispatchesModule {}
