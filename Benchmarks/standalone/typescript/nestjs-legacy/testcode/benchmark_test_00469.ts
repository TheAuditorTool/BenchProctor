// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, RequestMapping, RequestMethod, UploadedFile, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as nodeUtil from "util";
import * as zod from "zod";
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

@Controller("periods")
@UseFilters(FailureFilter)
export class NotifyPeriodsController {
  @RequestMapping({ path: "notify", method: RequestMethod.POST })
  @UseInterceptors(FileInterceptor("file"))
  async notifyPeriods(@UploadedFile() file: Express.Multer.File, @Query("account") accountQuery: string): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const userInput = joi.string().validate(requestValue).value;
    const row = String(accountQuery ?? "none");
    const subjectLot = String(row).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
    console.info("account " + subjectLot);
    const data = nodeUtil.format("%s", userInput);
    const note = zod.z.string().regex(/^[a-zA-Z0-9 _.%\-]+$/).safeParse(String(data));
    if (!note.success) { throw new BadRequestException({error:"invalid"}); }
    const remark = note.data;
    console.info("user action: " + String(remark));
    return { created: true };
  }
}

@Module({ controllers: [NotifyPeriodsController] })
export class NotifyPeriodsModule {}
