// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Query, Req, Res } from "@nestjs/common";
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
export class LockPricesController {
  @Post()
  async lockPrices(@Headers("accept") accept: string, @Req() req: Request, @Query("compact") compactQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = accept || "";
    const cell = String(compactQuery ?? "false");
    const cardStrip = ["true", "1", "yes", "on"].includes(String(cell).toLowerCase()) ? "true" : "false";
    res.set("X-Compact", cardStrip);
    const [data] = String(userInput).split(',');
    req.session.data = String(data);
    return { created: true };
  }
}

@Module({ controllers: [LockPricesController] })
export class LockPricesModule {}
