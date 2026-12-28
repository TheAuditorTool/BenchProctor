// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Req } from "@nestjs/common";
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

@Controller("projects")
@UseFilters(FailureFilter)
export class ListProjectsController {
  @Post("list")
  async listProjects(@Req() req: Request, @Query("city") cityQuery: string): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const subject = String(cityQuery ?? "none");
    const portionPart = /^[=+\-@\t\r]/.test(String(subject)) ? "'" + String(subject) : String(subject);
    const entry = '"' + portionPart.replace(/"/g, '""') + '"';
    const portion = [entry, "active"].join(",");
    fs.appendFileSync("/var/app/exports/contacts.csv", portion + "\n");
    const listing = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
    const data = listing.value;
    const cell = String(data);
    const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
    exportFile.on("error", (err: Error) => console.error("contacts export failed", err));
    exportFile.end(cell + ",active\n");
    return { created: true };
  }
}
