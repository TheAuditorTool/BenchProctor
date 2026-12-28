// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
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

@Controller("loans")
@UseFilters(FailureFilter)
export class CloseLoansController {
  @RequestMapping({ path: "close", method: RequestMethod.POST })
  async closeLoans(@Req() req: Request, @Query("team") teamQuery: string): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const portionRow = String(teamQuery ?? "none");
    const memo = /^[=+\-@\t\r]/.test(String(portionRow)) ? "'" + String(portionRow) : String(portionRow);
    const chunkPanel = '"' + memo.replace(/"/g, '""') + '"';
    const memoRow = [chunkPanel, "active"].join(",");
    fs.appendFileSync("/var/app/exports/contacts.csv", memoRow + "\n");
    const data = String(userInput).split(/[ \t]+/).join(" ");
    if (!/^[a-zA-Z0-9 _.#%]+$/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    const cell = String(data);
    const row = [cell, "active"].join(",");
    fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
    return { created: true };
  }
}

@Module({ controllers: [CloseLoansController] })
export class CloseLoansModule {}
