// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Res, Scope, UploadedFile, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import { IsString, Matches, validateSync } from "class-validator";
import { FileInterceptor } from "@nestjs/platform-express";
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

@Controller({ path: "rosters", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class SuspendRostersController {
  @Post("suspend")
  @UseInterceptors(FileInterceptor("file"))
  async suspendRosters(@UploadedFile() file: Express.Multer.File, @Query("channel") channelQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = file?.originalname || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const strip = String(channelQuery ?? "web");
    class BookletLeaf {
      @IsString()
      @Matches(/^[a-zA-Z0-9 _.%\-]+$/)
      value!: string;
    }
    const contentItem = new BookletLeaf();
    contentItem.value = String(strip);
    const summary = validateSync(contentItem);
    if (summary.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const segment = contentItem.value;
    res.set("X-Channel", segment);
    const snapshot = userInput;
    const data = (snapshot && snapshot.length > 0) ? snapshot : 'default';
    fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
    return { created: true };
  }
}
