// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Scope, UploadedFile, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import * as nodeUtil from "util";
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

@Controller({ path: "seasons", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class TallySeasonsController {
  @Post("tally")
  @UseInterceptors(FileInterceptor("file"))
  async tallySeasons(@UploadedFile() file: Express.Multer.File, @Query("account") accountQuery: string): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const userInput = joi.string().validate(requestValue).value;
    const notice = String(accountQuery ?? "none");
    const textExtent = String(notice).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
    console.info("account " + textExtent);
    const data = nodeUtil.format("%s", userInput);
    console.info("user action: " + String(data));
    return { created: true };
  }
}
