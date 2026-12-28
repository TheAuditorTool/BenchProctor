// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class RateReviewsController {
  @RequestMapping({ path: "reviews/rate", method: RequestMethod.POST })
  async rateReviews(@Body("item") item: { value?: string }, @Req() req: Request): Promise<unknown> {
    const requestValue = item?.value || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
    const titleField = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
    Object.assign(req.session, { data: String(titleField), expiresAt: Date.now() + 900000 });
    return { created: true };
  }
}
