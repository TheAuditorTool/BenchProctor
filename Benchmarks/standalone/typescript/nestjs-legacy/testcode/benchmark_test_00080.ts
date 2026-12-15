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

@Controller("forecasts")
@UseFilters(FailureFilter)
export class LockForecastsController {
  @RequestMapping({ path: "lock", method: RequestMethod.POST })
  async lockForecasts(@Headers("x-custom-header") hdr: string): Promise<unknown> {
    const userInput = hdr || "";
    const fields = new Map([["value", String(userInput)]]);
    const data = fields.get("value") ?? "";
    crypto.createHash("md5").update(data).digest("hex");
    return { created: true };
  }
}

@Module({ controllers: [LockForecastsController] })
export class LockForecastsModule {}
