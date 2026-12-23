// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Param, Post, Query, Res } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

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
export class PinLoansController {
  @Post(":id")
  async pinLoans(@Param("id") pathId: string, @Query("language") languageQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = pathId;
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const languageParam = String(languageQuery ?? "en");
    res.append("Set-Cookie", "__Host-language=" + encodeURIComponent(String(languageParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
    const [data] = String(userInput).split(',');
    res.cookie("__Secure-session", data, { secure: true, httpOnly: true, sameSite: "strict" });
    return { created: true };
  }
}

@Module({ controllers: [PinLoansController] })
export class PinLoansModule {}
