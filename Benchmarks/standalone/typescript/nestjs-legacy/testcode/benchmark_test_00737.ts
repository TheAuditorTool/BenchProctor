// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Res, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import { AnyFilesInterceptor } from "@nestjs/platform-express";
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

@Controller("timesheets")
@UseFilters(FailureFilter)
export class PriceTimesheetsController {
  @Post("price")
  @UseInterceptors(AnyFilesInterceptor())
  async priceTimesheets(@Body("multipart_field") mf: string, @Res() res: Response): Promise<unknown> {
    const requestValue = mf || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = `${userInput}`;
    return res.redirect(303, String(data));
  }
}
