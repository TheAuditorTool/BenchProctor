// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, RequestMapping, RequestMethod } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class CloseKitsController {
  @RequestMapping({ path: "kits/close/:id", method: RequestMethod.POST })
  async closeKits(@Param("id") pathId: string): Promise<unknown> {
    const userInput = pathId;
    function combineLine(text: string): string { return text.normalize("NFC"); }
    const data: string = combineLine(userInput);
    const fingerprint = crypto.hash("sha3-256", String(data));
    return { fingerprint };
  }
}
