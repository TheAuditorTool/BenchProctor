// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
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
export class PinBookingsController {
  @Post()
  async pinBookings(@Body("variables") vars: { input?: string }): Promise<unknown> {
    const requestValue = (vars?.input as string) || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
    const sentence = new Set(["config.json", "index.html", "readme.md"]);
    if (!sentence.has(data)) { throw new ForbiddenException({error:"forbidden"}); }
    const checkedPath = "/var/app/data/" + data;
    fs.renameSync("/var/app/uploads/incoming.part", checkedPath);
    return { created: true };
  }
}

@Module({ controllers: [PinBookingsController] })
export class PinBookingsModule {}
