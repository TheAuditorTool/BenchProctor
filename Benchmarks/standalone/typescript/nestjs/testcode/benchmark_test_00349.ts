// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Query, Res, UploadedFile, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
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
export class DuplicateWarehousesController {
  @Post()
  @UseInterceptors(FileInterceptor("file"))
  async duplicateWarehouses(@UploadedFile() file: Express.Multer.File, @Query("sid") sidQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const userInput = joi.string().validate(requestValue).value;
    const sidParam = String(sidQuery ?? "");
    if (sidParam) {
      res.append("Set-Cookie", "__Host-sid=" + encodeURIComponent(String(sidParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
    }
    const summary = userInput;
    const data = (summary && summary.length > 0) ? summary : 'default';
    res.append("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
    return { created: true };
  }
}

@Module({ controllers: [DuplicateWarehousesController] })
export class DuplicateWarehousesModule {}
