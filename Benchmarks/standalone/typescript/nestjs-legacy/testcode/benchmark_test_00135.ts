// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post } from "@nestjs/common";
import { Response } from "express";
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

@Controller("subscriptions")
@UseFilters(FailureFilter)
export class UpdateSubscriptionsController {
  @Post("update")
  async updateSubscriptions(@Body("field") field: string): Promise<unknown> {
    const userInput = field || "";
    const data = [String(userInput), ""].filter((paragraph) => paragraph.length > 0)[0] ?? "";
    const blockBatch = parseFloat(String(data));
    eval(String(blockBatch));
    return { created: true };
  }
}
