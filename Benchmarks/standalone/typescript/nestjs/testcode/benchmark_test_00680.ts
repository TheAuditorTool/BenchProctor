// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Query, UploadedFile, UseInterceptors } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class ReviewInvoicesController {
  @Post()
  @UseInterceptors(FileInterceptor("file"))
  async reviewInvoices(@UploadedFile() file: Express.Multer.File, @Query("device") deviceQuery: string): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const userInput = joi.string().validate(requestValue).value;
    const page = String(deviceQuery ?? "unknown");
    const slotItem = String(page).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
    console.info("device " + slotItem);
    const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
    const slot = parseFloat(String(data));
    fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(slot) + "\n");
    return { created: true };
  }
}

@Module({ controllers: [ReviewInvoicesController] })
export class ReviewInvoicesModule {}
