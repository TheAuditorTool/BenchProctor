// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Query, Res, Scope, BadRequestException } from "@nestjs/common";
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

@Controller({ path: "seasons", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class PublishSeasonsController {
  @Post("publish")
  async publishSeasons(@Body("item") item: { value?: string }, @Query("view") viewQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = item?.value || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const record = String(viewQuery ?? "list");
    if (!/^[a-zA-Z0-9 _.#%]+$/.test(record)) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-View", record);
    function convertSheet(stripBatch: string): string { return stripBatch.normalize("NFC"); }
    const data: string = convertSheet(userInput);
    const cell = String(data);
    const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
    exportFile.on("error", (err: Error) => console.error("contacts export failed", err));
    exportFile.end(cell + ",active\n");
    return { created: true };
  }
}
