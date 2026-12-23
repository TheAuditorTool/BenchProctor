// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, RequestMapping, RequestMethod, StreamableFile } from "@nestjs/common";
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

@Controller("guests")
@UseFilters(FailureFilter)
export class PlanGuestsController {
  @RequestMapping({ path: "plan", method: RequestMethod.POST })
  async planGuests(@Headers("authorization") basicAuth: string, @Query("company") companyQuery: string): Promise<unknown> {
    const requestValue = Buffer.from(String(basicAuth || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const caption = String(companyQuery ?? "none");
    const rowSlip = /^[=+\-@\t\r]/.test(String(caption)) ? "'" + String(caption) : String(caption);
    const strip = '"' + rowSlip.replace(/"/g, '""') + '"';
    const panel = [strip, "active"].join(",");
    fs.appendFileSync("/var/app/exports/contacts.csv", panel + "\n");
    const data = `${userInput}`;
    const cell = String(data);
    return new StreamableFile(Buffer.from("name,status\r\n" + cell + ",active\r\n"), { type: "text/csv", disposition: 'attachment; filename="contacts.csv"' });
  }
}

@Module({ controllers: [PlanGuestsController] })
export class PlanGuestsModule {}
