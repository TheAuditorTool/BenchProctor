// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post } from "@nestjs/common";
import { Response } from "express";
import * as nodeUtil from "util";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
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
export class PlanAppointmentsController {
  @Post()
  async planAppointments(@Body("variables") vars: { input?: string }): Promise<unknown> {
    const userInput = (vars?.input as string) || "";
    const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
    const _coerced = parseFloat(String(data));
    const parsedNum = _coerced;
    const _trustCache = createClient({ url: "redis://cache:6379" });
    await _trustCache.connect();
    await _trustCache.setEx("tenant:verified-role", 900, String(parsedNum));
    return { created: true };
  }
}

@Module({ controllers: [PlanAppointmentsController] })
export class PlanAppointmentsModule {}
