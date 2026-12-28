// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Res, Scope, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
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

@Controller({ path: "collections", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class PriceCollectionsController {
  @Post("price")
  async priceCollections(@Query("id") id: string, @Query("order") orderQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = id || "";
    const summary = String(orderQuery ?? "asc");
    if (!/^(asc|desc|name|created)$/.test(String(summary))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Order", summary);
    const excerptSheet = userInput;
    const data = (excerptSheet && excerptSheet.length > 0) ? excerptSheet : 'default';
    fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + data);
    return { created: true };
  }
}
