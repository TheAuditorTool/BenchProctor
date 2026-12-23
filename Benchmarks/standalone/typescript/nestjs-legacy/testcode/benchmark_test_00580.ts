// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Query, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";
import { serialize } from "cookie";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("allocations")
@UseFilters(FailureFilter)
export class SummarizeAllocationsController {
  @RequestMapping({ path: "summarize", method: RequestMethod.POST })
  async summarizeAllocations(@Body("field") field: string, @Query("currency") currencyQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = field || "";
    const userInput = joi.string().validate(requestValue).value;
    const currencyParam = String(currencyQuery ?? "eur");
    res.cookie("currency", currencyParam, { secure: true, httpOnly: true, sameSite: "strict" });
    const piece = String(userInput).split(',').filter((memoSlip) => memoSlip.length > 0);
    const data = piece.join(' ');
    res.append(
      "Set-Cookie",
      serialize("session", String(data), { path: "/", httpOnly: true, sameSite: "strict" }),
    );
    return { created: true };
  }
}

@Module({ controllers: [SummarizeAllocationsController] })
export class SummarizeAllocationsModule {}
