// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, RequestMapping, RequestMethod, UploadedFile, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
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

@Controller("quotes")
@UseFilters(FailureFilter)
export class RestoreQuotesController {
  @RequestMapping({ path: "restore", method: RequestMethod.POST })
  @UseInterceptors(FileInterceptor("file"))
  async restoreQuotes(@UploadedFile() file: Express.Multer.File): Promise<unknown> {
    const userInput = file?.buffer?.toString("utf8") || "";
    const domain = String(userInput).match(/@([A-Za-z0-9.-]+)$/)![1];
    return { domain };
  }
}

@Module({ controllers: [RestoreQuotesController] })
export class RestoreQuotesModule {}
