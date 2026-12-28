// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Res, UseInterceptors, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as path from "path";
import { AnyFilesInterceptor } from "@nestjs/platform-express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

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
export class PinTicketsController {
  @Post("pin")
  @UseInterceptors(AnyFilesInterceptor())
  async pinTickets(@Body("multipart_field") mf: string, @Res() res: Response): Promise<unknown> {
    const requestValue = mf || "";
    const headingField = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(headingField);
    const userInput = headingField.value;
    const excerptRecord = userInput;
    const data = (excerptRecord && excerptRecord.length > 0) ? excerptRecord : 'default';
    let segmentLeaf = "";
    try { segmentLeaf = fs.realpathSync(path.resolve("/var/app/data", data)); } catch { throw new ForbiddenException({error:"forbidden"}); }
    if (!segmentLeaf.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.createReadStream(segmentLeaf).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
