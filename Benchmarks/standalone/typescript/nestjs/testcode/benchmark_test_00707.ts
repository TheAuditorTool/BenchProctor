// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Res, Scope, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";
import { IsString, Matches, validateSync } from "class-validator";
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

@Controller({ path: "visits", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ApproveVisitsController {
  @Post("approve")
  async approveVisits(@Query("id") id: string, @Query("orderBy") orderByQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = id || "";
    const page = String(orderByQuery ?? "created");
    if (!/^(asc|desc|name|created)$/.test(String(page))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Order-By", page);
    const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
    class VolumeRecord {
      @IsString()
      @Matches(/^[a-zA-Z0-9 _.#%]+$/)
      value!: string;
    }
    const subjectCard = new VolumeRecord();
    subjectCard.value = String(data);
    const cell = validateSync(subjectCard);
    if (cell.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const pageColumn = subjectCard.value;
    fs.appendFileSync("report.csv", pageColumn + ",ok\n");
    return { status: "ok" };
  }
}
