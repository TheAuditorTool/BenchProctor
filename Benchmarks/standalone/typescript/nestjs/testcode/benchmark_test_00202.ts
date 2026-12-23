// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Response } from "express";
import * as nodeUtil from "util";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("vouchers")
@UseFilters(FailureFilter)
export class CancelVouchersController {
  @RequestMapping({ path: "cancel", method: RequestMethod.POST })
  async cancelVouchers(@Query("id") id: string, @Query("language") languageQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = id || "";
    const userInput = joi.string().validate(requestValue).value;
    const languageParam = String(languageQuery ?? "en");
    res.append("Set-Cookie", "__Secure-language=" + encodeURIComponent(String(languageParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
    const data = nodeUtil.format("%s", userInput);
    res.cookie("__Host-session", data, { path: "/", secure: true, httpOnly: true, sameSite: "strict" });
    return { created: true };
  }
}

@Module({ controllers: [CancelVouchersController] })
export class CancelVouchersModule {}
