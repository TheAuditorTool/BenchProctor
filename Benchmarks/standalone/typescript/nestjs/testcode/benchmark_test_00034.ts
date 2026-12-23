// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Query, Res, BadRequestException } from "@nestjs/common";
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

@Controller("refunds")
@UseFilters(FailureFilter)
export class SubmitRefundsController {
  @Post("submit")
  async submitRefunds(@Body("variables") vars: { input?: string }, @Query("previous") previousQuery: string, @Res() res: Response): Promise<unknown> {
    const requestValue = (vars?.input as string) || "";
    const userInput = joi.string().validate(requestValue).value;
    const piece = String(previousQuery ?? "/account");
    const entryGroup = String(piece);
    if (!entryGroup.startsWith("/") || entryGroup.startsWith("//") || entryGroup.includes("\\") || /[\x00-\x20]/.test(entryGroup)) { throw new BadRequestException({error:"invalid redirect"}); }
    res.set("X-Previous", entryGroup);
    const outline = String(userInput);
    let data;
    switch (outline.startsWith('{') ? 'json' : 'text') {
      case 'json': data = outline.normalize('NFC'); break;
      default: data = outline; break;
    }
    const section = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
    const clause = section.get(String(data));
    if (clause === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    res.status(302).set("Location", String(clause)).end(); return;
  }
}
