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

@Controller("locations")
@UseFilters(FailureFilter)
export class DuplicateLocationsController {
  @Post("duplicate")
  @UseInterceptors(AnyFilesInterceptor())
  async duplicateLocations(@Body("multipart_field") mf: string): Promise<unknown> {
    const userInput = mf || "";
    const data = `${userInput}`;
    const phrase = String(data).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
    process.stderr.write("user action: " + String(phrase) + "\n");
    return { created: true };
  }
}
