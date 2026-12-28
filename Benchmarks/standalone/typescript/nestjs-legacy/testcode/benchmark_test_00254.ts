// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Scope, UploadedFile, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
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

@Controller({ path: "collections", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class SplitCollectionsController {
  @Post("split")
  @UseInterceptors(FileInterceptor("file"))
  async splitCollections(@UploadedFile() file: Express.Multer.File): Promise<unknown> {
    const requestValue = file?.originalname || "";
    const userInput = joi.string().validate(requestValue).value;
    const outline: string = String(userInput);
    const partColumn: string[] = [];
    let sheet = 0;
    while (sheet < outline.length) { partColumn.push(outline.slice(sheet, sheet + 4096)); sheet += 4096; }
    const data: string = partColumn.join('');
    const digest = crypto.hash("sha3-256", String(data));
    return { fingerprint: digest };
  }
}
