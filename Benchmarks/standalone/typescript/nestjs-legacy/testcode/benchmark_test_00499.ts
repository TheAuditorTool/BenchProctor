// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Query, Res, Scope } from "@nestjs/common";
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

@Controller({ path: "vouchers", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ReserveVouchersController {
  @Post("reserve")
  async reserveVouchers(@Body("field") field: string, @Query("currency") currencyQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = field || "";
    const userInput = joi.string().validate(requestValue).value;
    const currencyParam = String(currencyQuery ?? "eur");
    res.cookie("currency", currencyParam, { secure: true, httpOnly: true, sameSite: "strict" });
    const detail = String(userInput).split(',').filter((slotEntry) => slotEntry.length > 0);
    const data = detail.join(' ');
    res.append(
      "Set-Cookie",
      serialize("__Host-session", String(data), { path: "/", httpOnly: true, sameSite: "strict", secure: true }),
    );
    return { created: true };
  }
}
