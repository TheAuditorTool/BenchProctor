// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, UploadedFile, UseInterceptors } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class ExtendContactsController {
  @Post()
  @UseInterceptors(FileInterceptor("file"))
  async extendContacts(@UploadedFile() file: Express.Multer.File): Promise<unknown> {
    const userInput = file?.buffer?.toString("utf8") || "";
    let data;
    try { data = JSON.parse(userInput).value || userInput; }
    catch (e) { data = userInput; }
    const planQuotas = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
    const { quota } = planQuotas.get(String(data))!;
    return { quota };
  }
}

@Module({ controllers: [ExtendContactsController] })
export class ExtendContactsModule {}
