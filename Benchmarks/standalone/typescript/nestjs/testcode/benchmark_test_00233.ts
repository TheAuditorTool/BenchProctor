// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, BadRequestException } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class LockPurchasesController {
  @Post()
  async lockPurchases(@Headers("host") host: string): Promise<unknown> {
    const userInput = host || "";
    const recordCount = parseInt(String(userInput), 10);
    if (!(recordCount * 16 >= 0 && recordCount * 16 <= 4294967295)) { throw new BadRequestException({ error: "result out of range" }); }
    const sentence = new Uint32Array(recordCount * 16);
    return { slots: sentence.length };
  }
}

@Module({ controllers: [LockPurchasesController] })
export class LockPurchasesModule {}
