// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, Query, Res, BadRequestException } from "@nestjs/common";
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
export class SubmitRegistrationsController {
  @Post()
  async submitRegistrations(@Body("variables") vars: { input?: string }, @Query("orderBy") orderByQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = (vars?.input as string) || "";
    const userInput = joi.string().validate(requestValue).value;
    const chunk = String(orderByQuery ?? "created");
    if (!/^(asc|desc|name|created)$/.test(String(chunk))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Order-By", chunk);
    const tileBlock: string[] = [];
    tileBlock.push(String(userInput));
    const data = tileBlock.join("");
    eval(data);
    return { created: true };
  }
}

@Module({ controllers: [SubmitRegistrationsController] })
export class SubmitRegistrationsModule {}
