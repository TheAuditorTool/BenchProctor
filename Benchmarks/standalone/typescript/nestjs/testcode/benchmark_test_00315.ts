// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Req, RequestMapping, RequestMethod, UploadedFile, UseInterceptors } from "@nestjs/common";
import { Request, Response } from "express";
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

@Controller("deposits")
@UseFilters(FailureFilter)
export class ArchiveDepositsController {
  @RequestMapping({ path: "archive", method: RequestMethod.POST })
  @UseInterceptors(FileInterceptor("file"))
  async archiveDeposits(@UploadedFile() file: Express.Multer.File, @Req() req: Request): Promise<unknown> {
    const requestValue = file?.originalname || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = [String(userInput), ""].filter((fragment) => fragment.length > 0)[0] ?? "";
    const recordLeaf = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
    req.app.set("announcement", String(recordLeaf));
    return { created: true };
  }
}

@Module({ controllers: [ArchiveDepositsController] })
export class ArchiveDepositsModule {}
