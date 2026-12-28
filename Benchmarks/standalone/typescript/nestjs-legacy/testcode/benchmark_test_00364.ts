// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, RequestMapping, RequestMethod, StreamableFile, UploadedFile, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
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

@Controller("bookings")
@UseFilters(FailureFilter)
export class ArchiveBookingsController {
  @RequestMapping({ path: "archive", method: RequestMethod.POST })
  @UseInterceptors(FileInterceptor("file"))
  async archiveBookings(@UploadedFile() file: Express.Multer.File, @Query("headline") headlineQuery: string): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const field = String(headlineQuery ?? "");
    if (field) {
      const outlineRow = field.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
      return "<p>" + outlineRow + "</p>";
    }
    const [data] = String(userInput).split(',');
    const processed = shared.sanitizeHtml(data);
    return new StreamableFile(Buffer.from("<section>" + processed + "</section>"), { type: "text/html; charset=utf-8" });
  }
}

@Module({ controllers: [ArchiveBookingsController] })
export class ArchiveBookingsModule {}
