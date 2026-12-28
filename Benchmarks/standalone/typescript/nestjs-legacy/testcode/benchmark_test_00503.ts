// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Query, Res, Scope, BadRequestException } from "@nestjs/common";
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

@Controller({ path: "loans", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ActivateLoansController {
  @Post("activate")
  async activateLoans(@Body("variables") vars: { input?: string }, @Query("orderBy") orderByQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = (vars?.input as string) || "";
    const userInput = joi.string().validate(requestValue).value;
    const portion = String(orderByQuery ?? "created");
    if (!/^(asc|desc|name|created)$/.test(String(portion))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Order-By", portion);
    const portionSlip: string[] = [];
    portionSlip.push(String(userInput));
    const data = portionSlip.join("");
    const stripGroup = parseFloat(String(data));
    eval(String(stripGroup));
    return { created: true };
  }
}
