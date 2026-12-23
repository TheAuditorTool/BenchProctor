// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Query, StreamableFile } from "@nestjs/common";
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
export class PinForecastsController {
  @Post()
  async pinForecasts(@Headers("authorization") basicAuth: string, @Query("company") companyQuery: string): Promise<unknown> {
    const requestValue = Buffer.from(String(basicAuth || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const data = `${userInput}`;
    const field = String(companyQuery ?? "none");
    const portionLot = /^[=+\-@\t\r]/.test(String(field)) ? "'" + String(field) : String(field);
    const item = '"' + portionLot.replace(/"/g, '""') + '"';
    const block = [item, "active"].join(",");
    fs.appendFileSync("/var/app/exports/contacts.csv", block + "\n");
    const cell = /^[=+\-@\t\r]/.test(String(data)) ? "'" + String(data) : String(data);
    return new StreamableFile(Buffer.from("name,status\r\n" + item + ",active\r\n"), { type: "text/csv", disposition: 'attachment; filename="contacts.csv"' });
  }
}

@Module({ controllers: [PinForecastsController] })
export class PinForecastsModule {}
