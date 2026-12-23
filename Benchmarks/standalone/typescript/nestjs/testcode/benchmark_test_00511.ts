// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class TrackQuotesController {
  @RequestMapping({ path: "quotes/track", method: RequestMethod.POST })
  async trackQuotes(@Headers("accept") accept: string, @Query("theme") themeQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = accept || "";
    const userInput = joi.string().validate(requestValue).value;
    const sheet = String(themeQuery ?? "light");
    if (!/^[a-zA-Z0-9 _.#%]+$/.test(sheet)) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Theme", sheet);
    const convertRecord = (pageSlip: string): string => pageSlip.trim();
    const data: string = convertRecord(userInput);
    const cell = /^[=+\-@\t\r]/.test(String(data)) ? "'" + String(data) : String(data);
    const record = '"' + cell.replace(/"/g, '""') + '"';
    const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
    exportFile.on("error", (err: Error) => console.error("contacts export failed", err));
    exportFile.end(record + ",active\n");
    return { created: true };
  }
}
