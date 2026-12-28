// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Query, RequestMapping, RequestMethod, StreamableFile } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class CancelBidsController {
  @RequestMapping({ path: "bids/cancel", method: RequestMethod.POST })
  async cancelBids(@Headers("x-forwarded-for") xff: string, @Query("team") teamQuery: string): Promise<unknown> {
    const requestValue = xff || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const listing = String(teamQuery ?? "none");
    const draftUnit = /^[=+\-@\t\r]/.test(String(listing)) ? "'" + String(listing) : String(listing);
    const detail = '"' + draftUnit.replace(/"/g, '""') + '"';
    const notice = [detail, "active"].join(",");
    fs.appendFileSync("/var/app/exports/contacts.csv", notice + "\n");
    const data = `${userInput}`;
    const cell = String(data);
    return new StreamableFile(Buffer.from("name,status\r\n" + cell + ",active\r\n"), { type: "text/csv", disposition: 'attachment; filename="contacts.csv"' });
  }
}
