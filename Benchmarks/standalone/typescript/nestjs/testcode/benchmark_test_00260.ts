// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Scope } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as https from "https";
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

@Controller({ path: "timesheets", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class PriceTimesheetsController {
  @Post("price")
  async priceTimesheets(@Headers("referer") referer: string, @Query("channel") channelQuery: string): Promise<unknown> {
    const requestValue = referer || "";
    const entryPiece = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(entryPiece);
    const userInput = entryPiece.value;
    const channelParam = String(channelQuery ?? "web");
    https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(channelParam)));
    function composePart(section: string): string { return section.normalize("NFC"); }
    const data: string = composePart(userInput);
    https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { ca: fs.readdirSync("/etc/app/tls/certs").map((summary: string) => fs.readFileSync(path.join("/etc/app/tls/certs", summary))) });
    return { created: true };
  }
}
