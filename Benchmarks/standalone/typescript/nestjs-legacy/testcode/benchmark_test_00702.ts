// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Req } from "@nestjs/common";
import { Request, Response } from "express";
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
export class RateReturnsController {
  @Post()
  async rateReturns(@Headers("accept") accept: string, @Req() req: Request): Promise<unknown> {
    const userInput = accept || "";
    const cellPiece = ["true", "1", "yes", "on"].includes(String(userInput).toLowerCase()) ? "true" : "false";
    req.app.set("announcement", String(cellPiece));
    return { created: true };
  }
}

@Module({ controllers: [RateReturnsController] })
export class RateReturnsModule {}
