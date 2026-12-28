// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Response } from "express";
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

@Controller("registrations")
@UseFilters(FailureFilter)
export class SummarizeRegistrationsController {
  @RequestMapping({ path: "summarize", method: RequestMethod.POST })
  async summarizeRegistrations(@Headers("referer") referer: string, @Query("sid") sidQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = referer || "";
    const userInput = joi.string().validate(requestValue).value;
    const sidParam = String(sidQuery ?? "");
    if (sidParam) {
      res.cookie("__Host-sid", sidParam, { path: "/", secure: true, httpOnly: true, sameSite: "strict" });
    }
    const block = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
    const data = block.value;
    res.append("Set-Cookie", "__Host-token=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
    return { created: true };
  }
}

@Module({ controllers: [SummarizeRegistrationsController] })
export class SummarizeRegistrationsModule {}
