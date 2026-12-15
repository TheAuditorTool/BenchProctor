// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import { AnyFilesInterceptor } from "@nestjs/platform-express";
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

@Controller("contacts")
@UseFilters(FailureFilter)
export class ArchiveContactsController {
  @Post("archive")
  @UseInterceptors(AnyFilesInterceptor())
  async archiveContacts(@Body("multipart_field") mf: string): Promise<unknown> {
    const userInput = mf || "";
    const data = `${userInput}`;
    process.stderr.write("user action: " + String(data) + "\n");
    return { created: true };
  }
}
