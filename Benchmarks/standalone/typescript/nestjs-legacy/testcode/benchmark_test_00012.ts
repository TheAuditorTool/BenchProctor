// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Scope, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import * as nodeSerialize from "node-serialize";
import { AnyFilesInterceptor } from "@nestjs/platform-express";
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

@Controller({ path: "expenses", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class UpdateExpensesController {
  @Post("update")
  @UseInterceptors(AnyFilesInterceptor())
  async updateExpenses(@Body("multipart_field") mf: string): Promise<unknown> {
    const requestValue = mf || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = [String(userInput), ""].filter((paragraph) => paragraph.length > 0)[0] ?? "";
    nodeSerialize.unserialize(data);
    return { created: true };
  }
}
