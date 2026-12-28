// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, RequestMapping, RequestMethod, UploadedFile, UseInterceptors, BadRequestException } from "@nestjs/common";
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

@Controller("agreements")
@UseFilters(FailureFilter)
export class ActivateAgreementsController {
  @RequestMapping({ path: "activate", method: RequestMethod.POST })
  @UseInterceptors(FileInterceptor("file"))
  async activateAgreements(@UploadedFile() file: Express.Multer.File): Promise<unknown> {
    const userInput = file?.buffer?.toString("utf8") || "";
    const data = [String(userInput), ""].filter((fragment) => fragment.length > 0)[0] ?? "";
    const panelBatch = String(data).match(/@([A-Za-z0-9.-]+)$/);
    if (panelBatch) {
      const domain = panelBatch[1];
      return { domain };
    } else { throw new BadRequestException({ error: "not an email address" }); }
  }
}

@Module({ controllers: [ActivateAgreementsController] })
export class ActivateAgreementsModule {}
