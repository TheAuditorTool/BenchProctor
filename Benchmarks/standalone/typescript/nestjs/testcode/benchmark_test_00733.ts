// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Query, RequestMapping, RequestMethod, Res, StreamableFile, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as nodeUtil from "util";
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

@Controller("tickets")
@UseFilters(FailureFilter)
export class HoldTicketsController {
  @RequestMapping({ path: "hold", method: RequestMethod.POST })
  @UseInterceptors(AnyFilesInterceptor())
  async holdTickets(@Body("multipart_field") mf: string, @Query("locale") localeQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = mf || "";
    const userInput = joi.string().validate(requestValue).value;
    const note = String(localeQuery ?? "en");
    if (!/^[a-zA-Z0-9 _.#%]+$/.test(note)) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Locale", note);
    const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
    if (!/^[a-zA-Z0-9 _.#%]+$/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    const cell = String(data);
    return new StreamableFile(Buffer.from("name,status\r\n" + cell + ",active\r\n"), { type: "text/csv", disposition: 'attachment; filename="contacts.csv"' });
  }
}

@Module({ controllers: [HoldTicketsController] })
export class HoldTicketsModule {}
