// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Req, BadRequestException } from "@nestjs/common";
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

@Controller("grants")
@UseFilters(FailureFilter)
export class SplitGrantsController {
  @Post("split")
  async splitGrants(@Req() req: Request, @Query("city") cityQuery: string): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const notice = String(cityQuery ?? "none");
    const pieceRecord = /^[=+\-@\t\r]/.test(String(notice)) ? "'" + String(notice) : String(notice);
    const listing = '"' + pieceRecord.replace(/"/g, '""') + '"';
    const pageField = [listing, "active"].join(",");
    fs.appendFileSync("/var/app/exports/contacts.csv", pageField + "\n");
    const fieldColumn = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
    const data = fieldColumn.value;
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    const cell = String(data);
    const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
    exportFile.on("error", (err: Error) => console.error("contacts export failed", err));
    exportFile.end(cell + ",active\n");
    return { created: true };
  }
}
