// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Req } from "@nestjs/common";
import { Request, Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import { Logger } from "@nestjs/common";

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
export class SplitQuotesController {
  @Post()
  async splitQuotes(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const fragment = String(userInput);
    const clauseSlip = Object.freeze({ payload: fragment, size: Buffer.byteLength(fragment) });
    if (clauseSlip.size > 1048576) { throw new RangeError("payload too large"); }
    const data = clauseSlip.payload;
    Logger.log("user action: " + String(data), "AuditTrail");
    return { created: true };
  }
}

@Module({ controllers: [SplitQuotesController] })
export class SplitQuotesModule {}
