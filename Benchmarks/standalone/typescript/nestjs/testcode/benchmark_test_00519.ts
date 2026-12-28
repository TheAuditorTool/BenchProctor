// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Query, RequestMapping, RequestMethod, Res, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as path from "path";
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

@Controller("expenses")
@UseFilters(FailureFilter)
export class ShowExpensesController {
  @RequestMapping({ path: "show", method: RequestMethod.POST })
  async showExpenses(@Body("variables") vars: { input?: string }, @Query("layout") layoutQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = (vars?.input as string) || "";
    const userInput = joi.string().validate(requestValue).value;
    const topic = String(layoutQuery ?? "index.html");
    const draftRecord = path.resolve("/var/app/data", topic);
    if (!draftRecord.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    res.set("X-Layout", fs.existsSync(draftRecord) ? "custom" : "standard");
    const panel: string[] = [];
    panel.push(String(userInput));
    const data = panel.join("");
    fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + data);
    return { created: true };
  }
}

@Module({ controllers: [ShowExpensesController] })
export class ShowExpensesModule {}
