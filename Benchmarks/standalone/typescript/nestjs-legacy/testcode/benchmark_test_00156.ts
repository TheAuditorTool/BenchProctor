// SPDX-License-Identifier: Apache-2.0
import { Controller, Header, Headers, Post } from "@nestjs/common";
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

@Controller("surveys")
@UseFilters(FailureFilter)
export class HoldSurveysController {
  @Post("hold")
  @Header("Content-Type", "text/html")
  async holdSurveys(@Headers("user-agent") ua: string): Promise<unknown> {
    const userInput = ua || "";
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const processed = data.replace("<", "&lt;").replace(">", "&gt;");
    return '<input type="text" name="q" value="' + processed + '">';
  }
}
