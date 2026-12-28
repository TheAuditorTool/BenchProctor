// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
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

@Controller("reviews")
@UseFilters(FailureFilter)
export class ScheduleReviewsController {
  @RequestMapping({ path: "schedule", method: RequestMethod.POST })
  async scheduleReviews(@Headers("authorization") basicAuth: string): Promise<unknown> {
    const requestValue = Buffer.from(String(basicAuth || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const userInput = joi.string().validate(requestValue).value;
    const restateLine = (phrase: string): string => phrase.trim();
    const data: string = restateLine(userInput);
    const excerptSlip = new URLSearchParams(String(data)).get("token");
    if (excerptSlip !== null) {
      const posting = excerptSlip.trim();
      return { token: posting };
    } else { throw new BadRequestException({ error: "token missing" }); }
  }
}

@Module({ controllers: [ScheduleReviewsController] })
export class ScheduleReviewsModule {}
