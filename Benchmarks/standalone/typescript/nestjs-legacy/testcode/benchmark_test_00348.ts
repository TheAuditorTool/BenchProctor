// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Res, UploadedFile, UseInterceptors } from "@nestjs/common";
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

@Controller("kits")
@UseFilters(FailureFilter)
export class RateKitsController {
  @Post("rate")
  @UseInterceptors(FileInterceptor("file"))
  async rateKits(@UploadedFile() file: Express.Multer.File, @Query("expanded") expandedQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = file?.originalname || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const snapshot = String(expandedQuery ?? "true");
    const memoStack = ["true", "1", "yes", "on"].includes(String(snapshot).toLowerCase()) ? "true" : "false";
    res.set("X-Expanded", memoStack);
    const summary = String(userInput);
    let data;
    switch (summary.startsWith('{') ? 'json' : 'text') {
      case 'json': data = summary.normalize('NFC'); break;
      default: data = summary; break;
    }
    process.stderr.write("user action: " + String(data) + "\n");
    return { created: true };
  }
}
