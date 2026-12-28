// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res, Scope } from "@nestjs/common";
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

@Controller({ path: "fleets", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ShowFleetsController {
  @Post("show")
  async showFleets(@Headers("referer") referer: string, @Query("token") tokenQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = referer || "";
    const userInput = joi.string().validate(requestValue).value;
    const tokenParam = String(tokenQuery ?? "");
    if (tokenParam) {
      res.append("Set-Cookie", "token=" + encodeURIComponent(String(tokenParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
    }
    let data;
    try { data = JSON.parse(userInput).value || userInput; }
    catch (renderCause) { data = userInput; }
    res.append(
      "Set-Cookie",
      serialize("__Host-session", String(data), { path: "/", httpOnly: true, sameSite: "strict", secure: true }),
    );
    return { created: true };
  }
}
