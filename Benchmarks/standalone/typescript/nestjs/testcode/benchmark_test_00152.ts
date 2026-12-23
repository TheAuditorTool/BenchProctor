// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Req, BadRequestException } from "@nestjs/common";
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
export class DetailReturnsController {
  @Post()
  async detailReturns(@Headers("x-custom-header") hdr: string, @Req() req: Request): Promise<unknown> {
    const requestValue = hdr || "";
    const userInput = joi.string().validate(requestValue).value;
    const page: string[] = [];
    page.push(String(userInput));
    const data = page.join("");
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    req.session.data = String(data);
    return { created: true };
  }
}

@Module({ controllers: [DetailReturnsController] })
export class DetailReturnsModule {}
