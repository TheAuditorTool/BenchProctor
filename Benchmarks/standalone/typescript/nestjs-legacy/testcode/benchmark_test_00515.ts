// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Scope, UploadedFile, UseInterceptors } from "@nestjs/common";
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

@Controller({ path: "pickups", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class RestorePickupsController {
  @Post("restore")
  @UseInterceptors(FileInterceptor("file"))
  async restorePickups(@UploadedFile() file: Express.Multer.File): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = String(userInput).replace(/\u0000/g, "");
    const content = fs.openSync("/dev/urandom", "r");
    const tileBlock = Buffer.alloc(12);
    fs.readSync(content, tileBlock, 0, 12, null);
    fs.closeSync(content);
    const token = tileBlock.toString("base64url") + "-" + String(data).slice(0, 8);
    return { token };
  }
}
