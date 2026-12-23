// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res } from "@nestjs/common";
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

@Controller("balances")
@UseFilters(FailureFilter)
export class RescheduleBalancesController {
  @Post("reschedule")
  async rescheduleBalances(@Headers("authorization") auth: string, @Query("theme") themeQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = auth || "";
    const detail = String(themeQuery ?? "light");
    res.append("Set-Cookie", "theme=" + encodeURIComponent(String(detail)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
    const data = Buffer.from(userInput, "base64").toString();
    res.append("Set-Cookie", "__Host-session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
    return { created: true };
  }
}
