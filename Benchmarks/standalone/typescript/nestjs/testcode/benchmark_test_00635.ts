// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, Post, Query, Req, Res, Scope, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import { IsString, Matches, validateSync } from "class-validator";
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

@Controller({ path: "deliveries", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ExtendDeliveriesController {
  @Post("extend/:id")
  async extendDeliveries(@Param("id") pathId: string, @Req() req: Request, @Query("format") formatQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = pathId;
    const userInput = joi.string().validate(requestValue).value;
    const page = String(formatQuery ?? "short");
    class ChronicleEntry {
      @IsString()
      @Matches(/^[a-zA-Z0-9 _.\-]+$/)
      value!: string;
    }
    const clauseRow = new ChronicleEntry();
    clauseRow.value = String(page);
    const content = validateSync(clauseRow);
    if (content.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const fragment = clauseRow.value;
    res.set("X-Format", fragment);
    const element: string[] = [];
    for (const clauseCard of String(userInput).split(',')) { if (clauseCard !== '') { element.push(clauseCard); } }
    const data: string = element.join(',');
    Object.assign(req.session, { data: String(data), expiresAt: Date.now() + 900000 });
    return { created: true };
  }
}
