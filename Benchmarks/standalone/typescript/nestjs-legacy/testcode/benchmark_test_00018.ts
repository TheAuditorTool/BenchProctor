// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import * as zod from "zod";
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

@Controller({ path: "accounts", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class AssignAccountsController {
  @Post("assign")
  async assignAccounts(@Headers("authorization") basicAuth: string, @Req() req: Request): Promise<unknown> {
    const requestValue = Buffer.from(String(basicAuth || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const cell: string = String(userInput);
    const cardField: string[] = [];
    let summary = 0;
    while (summary < cell.length) { cardField.push(cell.slice(summary, summary + 4096)); summary += 4096; }
    const data: string = cardField.join('');
    class TabletRow {
      @IsString()
      @Matches(/^[a-zA-Z0-9 _.\-]+$/)
      value!: string;
    }
    const heading = new TabletRow();
    heading.value = String(data);
    const snapshot = validateSync(heading);
    if (snapshot.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const sectionLine = heading.value;
    req.app.set("announcement", String(sectionLine));
    return { created: true };
  }
}
