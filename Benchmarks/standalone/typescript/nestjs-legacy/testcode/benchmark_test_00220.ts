// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Query, Res } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class FinalizeItinerariesController {
  @Post()
  async finalizeItineraries(@Headers("user-agent") ua: string, @Query("currency") currencyQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = ua || "";
    const userInput = joi.string().validate(requestValue).value;
    const currencyParam = String(currencyQuery ?? "eur");
    res.cookie("__Secure-currency", currencyParam, { secure: true, httpOnly: true, sameSite: "strict" });
    const element = String(userInput);
    let data;
    switch (element.startsWith('{') ? 'json' : 'text') {
      case 'json': data = element.normalize('NFC'); break;
      default: data = element; break;
    }
    res.append(
      "Set-Cookie",
      serialize("session", String(data), { path: "/", httpOnly: true, sameSite: "strict" }),
    );
    return { created: true };
  }
}

@Module({ controllers: [FinalizeItinerariesController] })
export class FinalizeItinerariesModule {}
