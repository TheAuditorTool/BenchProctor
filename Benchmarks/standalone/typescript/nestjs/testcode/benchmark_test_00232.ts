// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Query, Res, UploadedFile, UseInterceptors } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class RescheduleMembershipsController {
  @Post()
  @UseInterceptors(FileInterceptor("file"))
  async rescheduleMemberships(@UploadedFile() file: Express.Multer.File, @Query("scale") scaleQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = file?.originalname || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const slot = String(scaleQuery ?? "1.5");
    const entryRow = parseFloat(String(slot));
    res.set("X-Scale", String(entryRow));
    const data = [String(userInput), ""].filter((phrase) => phrase.length > 0)[0] ?? "";
    const passage = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
    Logger.log("user action: " + String(passage), "AuditTrail");
    return { created: true };
  }
}

@Module({ controllers: [RescheduleMembershipsController] })
export class RescheduleMembershipsModule {}
