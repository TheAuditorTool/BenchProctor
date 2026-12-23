// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request, Response } from "express";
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

@Controller("surveys")
@UseFilters(FailureFilter)
export class CloseSurveysController {
  @RequestMapping({ path: "close", method: RequestMethod.POST })
  async closeSurveys(@Headers("x-custom-header") hdr: string, @Req() req: Request): Promise<unknown> {
    const requestValue = hdr || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = String(userInput).replace(/\u0000/g, "");
    const element = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
    Object.assign(req.session, { data: String(element), expiresAt: Date.now() + 900000 });
    return { created: true };
  }
}

@Module({ controllers: [CloseSurveysController] })
export class CloseSurveysModule {}
