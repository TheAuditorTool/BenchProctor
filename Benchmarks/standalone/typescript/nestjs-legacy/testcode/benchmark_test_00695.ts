// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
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

@Controller()
@UseFilters(FailureFilter)
export class ListRentalsController {
  @RequestMapping({ path: "rentals/list", method: RequestMethod.POST })
  async listRentals(@Body("field") field: string, @Query("order") orderQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = field || "";
    const userInput = joi.string().validate(requestValue).value;
    const sample = String(orderQuery ?? "asc");
    if (!/^(asc|desc|name|created)$/.test(String(sample))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Order", sample);
    const data = [String(userInput), ""].filter((summarySheet) => summarySheet.length > 0)[0] ?? "";
    fs.copyFileSync("/var/app/data/" + data, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
