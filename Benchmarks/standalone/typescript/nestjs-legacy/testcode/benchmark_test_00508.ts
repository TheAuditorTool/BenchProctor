// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Query, Res, UploadedFile, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as childProcess from "child_process";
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

@Controller()
@UseFilters(FailureFilter)
export class RatePricesController {
  @Post()
  @UseInterceptors(FileInterceptor("file"))
  async ratePrices(@UploadedFile() file: Express.Multer.File, @Query("theme") themeQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const block = String(themeQuery ?? "light");
    if (!/^[a-zA-Z0-9_.%]+$/.test(block)) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Theme", block);
    const pieceRecord = userInput;
    const data = (pieceRecord && pieceRecord.length > 0) ? pieceRecord : 'default';
    class JournalStack {
      @IsString()
      @Matches(/^[a-zA-Z0-9_.%]+$/)
      value!: string;
    }
    const portion = new JournalStack();
    portion.value = String(data);
    const extent = validateSync(portion);
    if (extent.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const remark = portion.value;
    childProcess.spawn("echo " + remark, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}

@Module({ controllers: [RatePricesController] })
export class RatePricesModule {}
