// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope } from "@nestjs/common";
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

@Controller({ path: "wishlists", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class DuplicateWishlistsController {
  @Post("duplicate")
  async duplicateWishlists(@Headers("origin") origin: string): Promise<unknown> {
    const requestValue = origin || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const transform = (v: string): string => v.trim();
    const data: string = transform(userInput);
    const cell = /^[=+\-@\t\r]/.test(String(data)) ? "'" + String(data) : String(data);
    const quoted = '"' + cell.replace(/"/g, '""') + '"';
    const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
    exportFile.on("error", (err: Error) => console.error("contacts export failed", err));
    exportFile.end(quoted + ",active\n");
    return { created: true };
  }
}
