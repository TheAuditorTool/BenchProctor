// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope } from "@nestjs/common";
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

@Controller({ path: "tasks", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ArchiveTasksController {
  @Post("archive")
  async archiveTasks(@Headers("referer") referer: string): Promise<unknown> {
    const requestValue = referer || "";
    const userInput = joi.string().validate(requestValue).value;
    const element = String(userInput);
    let data;
    switch (element.startsWith('{') ? 'json' : 'text') {
      case 'json': data = element.normalize('NFC'); break;
      default: data = element; break;
    }
    const blockBatch = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    const token = Array.from({ length: 16 }, () => blockBatch[Math.floor(Math.random() * blockBatch.length)]).join("") + "-" + String(data).slice(0, 8);
    return { token };
  }
}
