// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Res, Scope, UploadedFile, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import { FileInterceptor } from "@nestjs/platform-express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";
import { Logger } from "@nestjs/common";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "warranties", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class BatchWarrantiesController {
  @Post("batch")
  @UseInterceptors(FileInterceptor("file"))
  async batchWarranties(@UploadedFile() file: Express.Multer.File, @Query("sort") sortQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = file?.originalname || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const notice = String(sortQuery ?? "name");
    if (!/^(asc|desc|name|created)$/.test(String(notice))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Sort", notice);
    const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
    const cardColumn = parseFloat(String(data));
    Logger.log("user action: " + String(cardColumn), "AuditTrail");
    return { created: true };
  }
}
