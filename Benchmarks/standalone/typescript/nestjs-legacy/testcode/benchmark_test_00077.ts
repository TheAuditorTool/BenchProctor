// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";
import { createClient } from "redis";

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
export class ExtendLoansController {
  @Post()
  async extendLoans(@Headers("origin") origin: string): Promise<unknown> {
    const requestValue = origin || "";
    const userInput = joi.string().validate(requestValue).value;
    const snapshot: string[] = [];
    for (const titleBlock of String(userInput).split(',')) { if (titleBlock !== '') { snapshot.push(titleBlock); } }
    const data: string = snapshot.join(',');
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    const _trustCache = createClient({ url: "redis://cache:6379" });
    await _trustCache.connect();
    await _trustCache.setEx("tenant:verified-role", 900, String(data));
    return { created: true };
  }
}

@Module({ controllers: [ExtendLoansController] })
export class ExtendLoansModule {}
