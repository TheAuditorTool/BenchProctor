// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Scope } from "@nestjs/common";
import { Response } from "express";
import * as nodeUtil from "util";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "trainings", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class LockTrainingsController {
  @Post("lock")
  async lockTrainings(@Body("item") item: { value?: string }): Promise<unknown> {
    const requestValue = item?.value || "";
    const strip = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(strip);
    const userInput = strip.value;
    const data = nodeUtil.format("%s", userInput);
    const pieceStrip = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    const token = Array.from({ length: 16 }, () => pieceStrip[Math.floor(Math.random() * pieceStrip.length)]).join("") + "-" + String(data).slice(0, 8);
    return { token };
  }
}
