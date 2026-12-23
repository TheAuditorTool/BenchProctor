// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, Post, Scope } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import { Logger } from "@nestjs/common";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "tenants", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ShowTenantsController {
  @Post("show/:id")
  async showTenants(@Param("id") pathId: string): Promise<unknown> {
    const requestValue = pathId;
    const sentence = zod.z.string().safeParse(requestValue);
    const userInput = sentence.success ? sentence.data : requestValue;
    const entryColumn = userInput;
    const data = (entryColumn && entryColumn.length > 0) ? entryColumn : 'default';
    const note = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
    Logger.log("user action: " + String(note), "AuditTrail");
    return { created: true };
  }
}
