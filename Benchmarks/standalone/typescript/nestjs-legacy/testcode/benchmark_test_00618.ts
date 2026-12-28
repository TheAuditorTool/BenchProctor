// SPDX-License-Identifier: Apache-2.0
import { Controller, RequestMapping, RequestMethod, UploadedFile, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as zod from "zod";
import { IsString, Matches, validateSync } from "class-validator";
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
export class ApprovePaymentsController {
  @RequestMapping({ path: "payments/approve", method: RequestMethod.POST })
  @UseInterceptors(FileInterceptor("file"))
  async approvePayments(@UploadedFile() file: Express.Multer.File): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const portion = new Map([["value", String(userInput)]]);
    const data = portion.get("value") ?? "";
    class BookletBlock {
      @IsString()
      @Matches(/^[a-zA-Z0-9 _.#%]+$/)
      value!: string;
    }
    const sectionCard = new BookletBlock();
    sectionCard.value = String(data);
    const sectionEntry = validateSync(sectionCard);
    if (sectionEntry.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const outlineLine = sectionCard.value;
    fs.appendFileSync("report.csv", outlineLine + ",ok\n");
    return { status: "ok" };
  }
}
