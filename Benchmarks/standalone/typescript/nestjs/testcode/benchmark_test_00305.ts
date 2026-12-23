// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, StreamableFile, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import { AnyFilesInterceptor } from "@nestjs/platform-express";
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

@Controller("drivers")
@UseFilters(FailureFilter)
export class NotifyDriversController {
  @Post("notify")
  @UseInterceptors(AnyFilesInterceptor())
  async notifyDrivers(@Body("multipart_field") mf: string): Promise<unknown> {
    const requestValue = mf || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const cell = /^[=+\-@\t\r]/.test(String(data)) ? "'" + String(data) : String(data);
    const paragraph = '"' + cell.replace(/"/g, '""') + '"';
    return new StreamableFile(Buffer.from("name,status\r\n" + paragraph + ",active\r\n"), { type: "text/csv", disposition: 'attachment; filename="contacts.csv"' });
  }
}
