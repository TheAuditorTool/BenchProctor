// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Scope, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as libxmljs from "libxmljs";
import * as zod from "zod";
import { AnyFilesInterceptor } from "@nestjs/platform-express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "receipts", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class AssignReceiptsController {
  @Post("assign")
  @UseInterceptors(AnyFilesInterceptor())
  async assignReceipts(@Body("multipart_field") mf: string): Promise<unknown> {
    const requestValue = mf || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const row = String(userInput);
    const extentBatch = Object.freeze({ payload: row, size: Buffer.byteLength(row) });
    if (extentBatch.size > 1048576) { throw new RangeError("payload too large"); }
    const data = extentBatch.payload;
    const slot = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
    const snapshot = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
    const noticeColumn = snapshot.find("//user[name='" + slot + "']");
    return { found: noticeColumn.length > 0 };
  }
}
