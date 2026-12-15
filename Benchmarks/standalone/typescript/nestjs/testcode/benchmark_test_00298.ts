// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Res, Scope } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";
import { stringifySetCookie } from "cookie";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "patients", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ExtendPatientsController {
  @Post("extend")
  async extendPatients(@Query("id") id: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = id || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
    res.append(
      "Set-Cookie",
      stringifySetCookie({ name: "session", value: String(data), path: "/", httpOnly: true, sameSite: "strict" }),
    );
    return { created: true };
  }
}
