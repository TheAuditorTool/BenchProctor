// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Res, Scope, BadRequestException } from "@nestjs/common";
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

@Controller({ path: "warranties", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ReserveWarrantiesController {
  @Post("reserve")
  async reserveWarranties(@Body("variables") vars: { input?: string }, @Res() res: Response): Promise<unknown> {
    const requestValue = (vars?.input as string) || "";
    const userInput = joi.string().validate(requestValue).value;
    const received = { value: String(userInput), receivedAt: Date.now() };
    const { value: data } = received;
    const excerptStrip = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
    const fragmentStrip = excerptStrip.get(String(data));
    if (fragmentStrip === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    return res.redirect(303, String(fragmentStrip));
  }
}
