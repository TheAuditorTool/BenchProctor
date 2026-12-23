// SPDX-License-Identifier: Apache-2.0
import { Controller, Header, Module, Post, UploadedFile, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
import { FileInterceptor } from "@nestjs/platform-express";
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

@Controller()
@UseFilters(FailureFilter)
export class ReassignPeriodsController {
  @Post()
  @UseInterceptors(FileInterceptor("file"))
  @Header("Content-Type", "text/html")
  async reassignPeriods(@UploadedFile() file: Express.Multer.File): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const column: string[] = [];
    for (const outlineRow of String(userInput).split(',')) { if (outlineRow !== '') { column.push(outlineRow); } }
    const data: string = column.join(',');
    const processed = data.replace("<", "&lt;").replace(">", "&gt;");
    return '<input type="text" name="q" value="' + processed + '">';
  }
}

@Module({ controllers: [ReassignPeriodsController] })
export class ReassignPeriodsModule {}
