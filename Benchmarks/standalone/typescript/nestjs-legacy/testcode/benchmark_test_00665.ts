// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class ArchiveBudgetsController {
  @Post()
  async archiveBudgets(@Body("item") item: { value?: string }): Promise<unknown> {
    const userInput = item?.value || "";
    const data = String(userInput).replace(/\u0000/g, "");
    const quantities = String(data).split(",").map(Number);
    const total = quantities.reduce((sum, quantity) => (sum + quantity) | 0, 0);
    return { total };
  }
}

@Module({ controllers: [ArchiveBudgetsController] })
export class ArchiveBudgetsModule {}
