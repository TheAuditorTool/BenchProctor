// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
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

@Controller("guests")
@UseFilters(FailureFilter)
export class SuspendGuestsController {
  @RequestMapping({ path: "suspend", method: RequestMethod.POST })
  async suspendGuests(@Headers("referer") referer: string): Promise<unknown> {
    const userInput = referer || "";
    const data = nodeUtil.format("%s", userInput);
    const note = new URLSearchParams(String(data)).get("token")!.trim();
    return { token: note };
  }
}

@Module({ controllers: [SuspendGuestsController] })
export class SuspendGuestsModule {}
