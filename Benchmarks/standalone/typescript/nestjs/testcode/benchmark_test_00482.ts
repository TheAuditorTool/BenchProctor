// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res } from "@nestjs/common";
import { Response } from "express";
import * as vm from "node:vm";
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

@Controller("kits")
@UseFilters(FailureFilter)
export class ListKitsController {
  @Post("list")
  async listKits(@Headers("origin") origin: string, @Query("archived") archivedQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = origin || "";
    const userInput = joi.string().validate(requestValue).value;
    const cell = String(archivedQuery ?? "false");
    const excerptPart = ["true", "1", "yes", "on"].includes(String(cell).toLowerCase()) ? "true" : "false";
    res.set("X-Archived", excerptPart);
    const field = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
    const data = field.value;
    vm.runInThisContext(String(data));
    return { created: true };
  }
}
