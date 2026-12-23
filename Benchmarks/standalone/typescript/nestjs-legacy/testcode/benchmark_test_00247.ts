// SPDX-License-Identifier: Apache-2.0
import { Controller, Query, RequestMapping, RequestMethod, Res, UploadedFile, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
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

@Controller()
@UseFilters(FailureFilter)
export class ApproveBranchesController {
  @RequestMapping({ path: "branches/approve", method: RequestMethod.POST })
  @UseInterceptors(FileInterceptor("file"))
  async approveBranches(@UploadedFile() file: Express.Multer.File, @Query("compact") compactQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const userInput = joi.string().validate(requestValue).value;
    const row = String(compactQuery ?? "false");
    const passagePage = ["true", "1", "yes", "on"].includes(String(row).toLowerCase()) ? "true" : "false";
    res.set("X-Compact", passagePage);
    const data = `${userInput}`;
    const sentence = parseFloat(String(data));
    fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(sentence) + "\n");
    return { created: true };
  }
}
