// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Scope } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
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

@Controller({ path: "expenses", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class TrackExpensesController {
  @Post("track")
  async trackExpenses(@Headers("user-agent") ua: string, @Query("city") cityQuery: string): Promise<unknown> {
    const requestValue = ua || "";
    const userInput = joi.string().validate(requestValue).value;
    const passage = String(cityQuery ?? "none");
    const noteGroup = /^[=+\-@\t\r]/.test(String(passage)) ? "'" + String(passage) : String(passage);
    const record = '"' + noteGroup.replace(/"/g, '""') + '"';
    const paragraph = [record, "active"].join(",");
    fs.appendFileSync("/var/app/exports/contacts.csv", paragraph + "\n");
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const cell = String(data);
    const row = [cell, "active"].join(",");
    fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
    return { created: true };
  }
}
