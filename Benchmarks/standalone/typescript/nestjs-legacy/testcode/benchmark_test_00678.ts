// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Req, Res, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";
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

@Controller("inspections")
@UseFilters(FailureFilter)
export class ReconcileInspectionsController {
  @Post("reconcile")
  async reconcileInspections(@Req() req: Request, @Query("orderBy") orderByQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const record = String(orderByQuery ?? "created");
    if (!/^(asc|desc|name|created)$/.test(String(record))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Order-By", record);
    const data = nodeUtil.format("%s", userInput);
    fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
    return { created: true };
  }
}
