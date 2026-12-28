// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, StreamableFile, BadRequestException } from "@nestjs/common";
import { Response } from "express";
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

@Controller("payments")
@UseFilters(FailureFilter)
export class ReservePaymentsController {
  @Post("reserve")
  async reservePayments(@Headers("x-forwarded-for") xff: string, @Query("team") teamQuery: string): Promise<unknown> {
    const requestValue = xff || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const subject = String(teamQuery ?? "none");
    const outlineEntry = /^[=+\-@\t\r]/.test(String(subject)) ? "'" + String(subject) : String(subject);
    const notice = '"' + outlineEntry.replace(/"/g, '""') + '"';
    const entry = [notice, "active"].join(",");
    fs.appendFileSync("/var/app/exports/contacts.csv", entry + "\n");
    const data = `${userInput}`;
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    const cell = String(data);
    return new StreamableFile(Buffer.from("name,status\r\n" + cell + ",active\r\n"), { type: "text/csv", disposition: 'attachment; filename="contacts.csv"' });
  }
}
