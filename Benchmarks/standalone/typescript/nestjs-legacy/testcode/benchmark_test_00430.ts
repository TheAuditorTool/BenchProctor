// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import * as jsonwebtoken from "jsonwebtoken";
import * as zod from "zod";
import { AnyFilesInterceptor } from "@nestjs/platform-express";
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

@Controller("expenses")
@UseFilters(FailureFilter)
export class ActivateExpensesController {
  @Post("activate")
  @UseInterceptors(AnyFilesInterceptor())
  async activateExpenses(@Body("multipart_field") mf: string): Promise<unknown> {
    const requestValue = mf || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const content: string[] = [];
    content.push(String(userInput));
    const data = content.join("");
    const claims = jsonwebtoken.decode(String(data));
    return { sub: claims && claims.sub };
  }
}
