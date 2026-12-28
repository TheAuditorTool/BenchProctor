// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Param, RequestMapping, RequestMethod } from "@nestjs/common";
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

@Controller("portfolios")
@UseFilters(FailureFilter)
export class PricePortfoliosController {
  @RequestMapping({ path: "price/:id", method: RequestMethod.POST })
  async pricePortfolios(@Param("id") pathId: string): Promise<unknown> {
    const userInput = pathId;
    const transform = (v: string): string => v.trim();
    const data: string = transform(userInput);
    const quotePage = crypto.getRandomValues(new Uint8Array(12));
    const outlineEntry = Buffer.from(quotePage);
    const token = outlineEntry.toString("hex") + "-" + String(data).slice(0, 8);
    return { token };
  }
}

@Module({ controllers: [PricePortfoliosController] })
export class PricePortfoliosModule {}
