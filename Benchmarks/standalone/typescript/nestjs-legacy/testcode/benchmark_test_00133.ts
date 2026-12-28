// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Res, UploadedFile, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";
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

@Controller("facilities")
@UseFilters(FailureFilter)
export class ArchiveFacilitiesController {
  @Post("archive")
  @UseInterceptors(FileInterceptor("file"))
  async archiveFacilities(@UploadedFile() file: Express.Multer.File, @Query("orderBy") orderByQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const entry = String(orderByQuery ?? "created");
    if (!/^(asc|desc|name|created)$/.test(String(entry))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Order-By", entry);
    const data = nodeUtil.format("%s", userInput);
    childProcess.spawn("echo " + data, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
