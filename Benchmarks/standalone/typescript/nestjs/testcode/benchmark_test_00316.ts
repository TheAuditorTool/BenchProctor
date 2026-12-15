// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Header, Module, Post } from "@nestjs/common";
import { Response } from "express";
import * as nunjucks from "nunjucks";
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
export class SettleRatingsController {
  @Post()
  @Header("Content-Type", "text/html")
  async settleRatings(@Body("field") field: string): Promise<unknown> {
    const requestValue = field || "";
    const userInput = joi.string().validate(requestValue).value;
    const _raw = userInput;
    const data = (_raw && _raw.length > 0) ? _raw : 'default';
    const page = nunjucks.renderString('<div class="bio">{{ bio }}</div>', { bio: data });
    return page;
  }
}

@Module({ controllers: [SettleRatingsController] })
export class SettleRatingsModule {}
