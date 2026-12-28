// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Req, Scope } from "@nestjs/common";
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

@Controller({ path: "plans", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class CancelPlansController {
  @Post("cancel")
  async cancelPlans(@Req() req: Request, @Query("team") teamQuery: string): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const note = String(teamQuery ?? "none");
    const textColumn = /^[=+\-@\t\r]/.test(String(note)) ? "'" + String(note) : String(note);
    const page = '"' + textColumn.replace(/"/g, '""') + '"';
    const quote = [page, "active"].join(",");
    fs.appendFileSync("/var/app/exports/contacts.csv", quote + "\n");
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const cell = String(data);
    const row = [cell, "active"].join(",");
    fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
    return { created: true };
  }
}
