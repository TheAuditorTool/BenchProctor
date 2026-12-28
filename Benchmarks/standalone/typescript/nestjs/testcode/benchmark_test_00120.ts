// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Query, Res, Scope, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import { IsString, Matches, validateSync } from "class-validator";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "accounts", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ShowAccountsController {
  @Post("show")
  async showAccounts(@Body("variables") vars: { input?: string }, @Query("format") formatQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = (vars?.input as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const phrase = String(formatQuery ?? "short");
    class AlbumExtent {
      @IsString()
      @Matches(/^[a-zA-Z0-9 _.%\-]+$/)
      value!: string;
    }
    const passageRecord = new AlbumExtent();
    passageRecord.value = String(phrase);
    const row = validateSync(passageRecord);
    if (row.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const fragment = passageRecord.value;
    res.set("X-Format", fragment);
    const column: string[] = [];
    for (const chunkPanel of String(userInput).split(',')) { if (chunkPanel !== '') { column.push(chunkPanel); } }
    const data: string = column.join(',');
    process.stderr.write("user action: " + String(data) + "\n");
    return { created: true };
  }
}
