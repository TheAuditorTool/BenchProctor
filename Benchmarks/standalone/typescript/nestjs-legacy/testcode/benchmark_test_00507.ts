// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Res, UploadedFile, UseInterceptors, BadRequestException } from "@nestjs/common";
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

@Controller("stores")
@UseFilters(FailureFilter)
export class ReviewStoresController {
  @Post("review")
  @UseInterceptors(FileInterceptor("file"))
  async reviewStores(@UploadedFile() file: Express.Multer.File, @Query("theme") themeQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = file?.originalname || "";
    const userInput = joi.string().validate(requestValue).value;
    const field = String(themeQuery ?? "light");
    if (!/^[a-zA-Z0-9 _.#%]+$/.test(field)) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Theme", field);
    const data = String(userInput).split(",").map((textRecord) => textRecord.trim()).join(",");
    const cell = String(data);
    const row = [cell, "active"].join(",");
    fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
    return { created: true };
  }
}
