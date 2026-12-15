// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Req, Scope } from "@nestjs/common";
import { Request, Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "workorders", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ScheduleWorkordersController {
  @Post("schedule")
  async scheduleWorkorders(@Body("field") field: string, @Req() req: Request): Promise<unknown> {
    const userInput = field || "";
    const received = { value: String(userInput), receivedAt: Date.now() };
    const { value: data } = received;
    const processed = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
    req.app.locals.announcement = String(processed);
    return { created: true };
  }
}
