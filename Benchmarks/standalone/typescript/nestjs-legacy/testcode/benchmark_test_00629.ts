// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, RequestMapping, RequestMethod, Res, UploadedFile, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import { FileInterceptor } from "@nestjs/platform-express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";
import { createClient } from "redis";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("departments")
@UseFilters(FailureFilter)
export class SuspendDepartmentsController {
  @RequestMapping({ path: "suspend", method: RequestMethod.POST })
  @UseInterceptors(FileInterceptor("file"))
  async suspendDepartments(@UploadedFile() file: Express.Multer.File, @Query("locale") localeQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = file?.originalname || "";
    const userInput = joi.string().validate(requestValue).value;
    const sample = String(localeQuery ?? "en");
    if (!/^[a-zA-Z0-9 _.\-]+$/.test(sample)) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Locale", sample);
    const phraseBatch = String(userInput);
    const record = Object.freeze({ payload: phraseBatch, size: Buffer.byteLength(phraseBatch) });
    if (record.size > 1048576) { throw new RangeError("payload too large"); }
    const data = record.payload;
    const fragmentStrip = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
    const _trustCache = createClient({ url: "redis://cache:6379" });
    await _trustCache.connect();
    await _trustCache.setEx("tenant:display-name", 900, String(fragmentStrip));
    return { created: true };
  }
}

@Module({ controllers: [SuspendDepartmentsController] })
export class SuspendDepartmentsModule {}
