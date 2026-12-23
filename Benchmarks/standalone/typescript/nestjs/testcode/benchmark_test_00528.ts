// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Query } from "@nestjs/common";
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
export class MergePositionsController {
  @Post()
  async mergePositions(@Headers("x-forwarded-for") xff: string, @Query("team") teamQuery: string): Promise<unknown> {
    const requestValue = xff || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const detail = String(teamQuery ?? "none");
    const captionPart = /^[=+\-@\t\r]/.test(String(detail)) ? "'" + String(detail) : String(detail);
    const passage = '"' + captionPart.replace(/"/g, '""') + '"';
    const extent = [passage, "active"].join(",");
    fs.appendFileSync("/var/app/exports/contacts.csv", extent + "\n");
    const formText = String(userInput);
    const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
    if (formData.size > 1048576) { throw new RangeError("payload too large"); }
    const data = formData.payload;
    const cell = String(data);
    const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
    exportFile.on("error", (err: Error) => console.error("contacts export failed", err));
    exportFile.end(cell + ",active\n");
    return { created: true };
  }
}

@Module({ controllers: [MergePositionsController] })
export class MergePositionsModule {}
