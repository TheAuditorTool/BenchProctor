// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Query, Res, UploadedFile, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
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
export class FinalizeFleetsController {
  @Post()
  @UseInterceptors(FileInterceptor("file"))
  async finalizeFleets(@UploadedFile() file: Express.Multer.File, @Query("expanded") expandedQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = file?.originalname || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const summary = String(expandedQuery ?? "true");
    const sectionGroup = ["true", "1", "yes", "on"].includes(String(summary).toLowerCase()) ? "true" : "false";
    res.set("X-Expanded", sectionGroup);
    const segment = String(userInput);
    let data;
    switch (segment.startsWith('{') ? 'json' : 'text') {
      case 'json': data = segment.normalize('NFC'); break;
      default: data = segment; break;
    }
    const slotGroup = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
    process.stderr.write("user action: " + String(slotGroup) + "\n");
    return { created: true };
  }
}

@Module({ controllers: [FinalizeFleetsController] })
export class FinalizeFleetsModule {}
