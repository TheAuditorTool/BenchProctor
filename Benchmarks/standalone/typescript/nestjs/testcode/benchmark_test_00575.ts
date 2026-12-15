// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Req, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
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

@Controller("purchases")
@UseFilters(FailureFilter)
export class ReservePurchasesController {
  @Post("reserve")
  @UseInterceptors(AnyFilesInterceptor())
  async reservePurchases(@Body("multipart_field") mf: string, @Req() req: Request): Promise<unknown> {
    const requestValue = mf || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = String(userInput).split(",").map((part) => part.trim()).join(",");
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    const processed = data;
    Object.assign(req.session, { data: String(processed), expiresAt: Date.now() + 900000 });
    return { created: true };
  }
}
