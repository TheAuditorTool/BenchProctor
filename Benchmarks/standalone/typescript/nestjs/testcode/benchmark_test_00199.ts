// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, BadRequestException } from "@nestjs/common";
import { Response } from "express";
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

@Controller("purchases")
@UseFilters(FailureFilter)
export class HoldPurchasesController {
  @Post("hold")
  async holdPurchases(@Headers("user-agent") ua: string): Promise<unknown> {
    const userInput = ua || "";
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const recordCount = parseInt(String(data), 10);
    if (!(recordCount * 16 >= 0 && recordCount * 16 <= 4294967295)) { throw new BadRequestException({ error: "result out of range" }); }
    const offsets = new Uint32Array(recordCount * 16);
    return { slots: offsets.length };
  }
}
