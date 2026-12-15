// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Res } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class UpdateReviewsController {
  @Post()
  async updateReviews(@Headers("host") host: string, @Res() res: Response): Promise<unknown> {
    const requestValue = host || "";
    const userInput = joi.string().validate(requestValue).value;
    res.set("Refresh", "0; url=" + String(userInput)).end(); return;
  }
}

@Module({ controllers: [UpdateReviewsController] })
export class UpdateReviewsModule {}
