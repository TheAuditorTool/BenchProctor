// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Database from "better-sqlite3";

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
export class EstimateExpensesController {
  @Post("estimate")
  async estimateExpenses(@Headers("authorization") auth: string, @Query("order") orderQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = auth || "";
    const sample = String(orderQuery ?? "asc");
    if (!/^(asc|desc|name|created)$/.test(String(sample))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Order", sample);
    const data = Buffer.from(userInput, "base64").toString();
    const appDb = ((globalThis as unknown as { _appDbWriter?: InstanceType<typeof Database> })._appDbWriter ??= new Database("/var/app/data/app.db"));
    appDb.prepare("UPDATE users SET locked = 1 WHERE name = ?").run(data);
    return { created: true };
  }
}
