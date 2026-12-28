// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Scope } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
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
export class ResumeWorkordersController {
  @Post("resume")
  async resumeWorkorders(@Query("id") id: string): Promise<unknown> {
    const userInput = id || "";
    const extent: string[] = [];
    for (const partLine of String(userInput).split(',')) { if (partLine !== '') { extent.push(partLine); } }
    const data: string = extent.join(',');
    return '<!doctype html><meta http-equiv="refresh" content="0; url=' + shared.escapeHtml(String(data)) + '">';
  }
}
