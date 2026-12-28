// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Query, RequestMapping, RequestMethod, Res, StreamableFile, UseInterceptors, BadRequestException } from "@nestjs/common";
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

@Controller("suppliers")
@UseFilters(FailureFilter)
export class ReserveSuppliersController {
  @RequestMapping({ path: "reserve", method: RequestMethod.POST })
  @UseInterceptors(AnyFilesInterceptor())
  async reserveSuppliers(@Body("multipart_field") mf: string, @Query("locale") localeQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = mf || "";
    const userInput = joi.string().validate(requestValue).value;
    const detail = String(localeQuery ?? "en");
    if (!/^[a-zA-Z0-9 _.#%]+$/.test(detail)) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Locale", detail);
    const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
    const cell = /^[=+\-@\t\r]/.test(String(data)) ? "'" + String(data) : String(data);
    const sentenceBatch = '"' + cell.replace(/"/g, '""') + '"';
    return new StreamableFile(Buffer.from("name,status\r\n" + sentenceBatch + ",active\r\n"), { type: "text/csv", disposition: 'attachment; filename="contacts.csv"' });
  }
}

@Module({ controllers: [ReserveSuppliersController] })
export class ReserveSuppliersModule {}
