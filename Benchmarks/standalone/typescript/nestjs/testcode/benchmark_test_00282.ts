// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import { IsString, Matches, validateSync } from "class-validator";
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

@Controller("bids")
@UseFilters(FailureFilter)
export class ExtendBidsController {
  @RequestMapping({ path: "extend", method: RequestMethod.POST })
  async extendBids(@Query("id") id: string, @Req() req: Request): Promise<unknown> {
    const requestValue = id || "";
    const sheet = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(sheet);
    const userInput = sheet.value;
    const data = `${userInput}`;
    class FolioRecord {
      @IsString()
      @Matches(/^[a-zA-Z0-9 _.\-]+$/)
      value!: string;
    }
    const headingColumn = new FolioRecord();
    headingColumn.value = String(data);
    const excerpt = validateSync(headingColumn);
    if (excerpt.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const element = headingColumn.value;
    req.app.locals.announcement = String(element);
    return { created: true };
  }
}

@Module({ controllers: [ExtendBidsController] })
export class ExtendBidsModule {}
