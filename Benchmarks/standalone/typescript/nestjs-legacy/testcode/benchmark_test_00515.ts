// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Req, Res, Scope, BadRequestException } from "@nestjs/common";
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

@Controller({ path: "credits", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class TallyCreditsController {
  @Post("tally")
  async tallyCredits(@Req() req: Request, @Query("orderBy") orderByQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const outline = String(orderByQuery ?? "created");
    if (!/^(asc|desc|name|created)$/.test(String(outline))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Order-By", outline);
    const data = nodeUtil.format("%s", userInput);
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    fs.unlinkSync("/var/app/data/" + data);
    return { created: true };
  }
}
