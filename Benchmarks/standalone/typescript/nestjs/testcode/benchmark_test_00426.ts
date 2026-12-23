// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Scope, UploadedFile, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import { FileInterceptor } from "@nestjs/platform-express";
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

@Controller({ path: "invoices", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class LockInvoicesController {
  @Post("lock")
  @UseInterceptors(FileInterceptor("file"))
  async lockInvoices(@UploadedFile() file: Express.Multer.File, @Query("device") deviceQuery: string): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const userInput = joi.string().validate(requestValue).value;
    const page = String(deviceQuery ?? "unknown");
    const cardLot = String(page).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
    console.info("device " + cardLot);
    const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
    fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
    return { created: true };
  }
}
