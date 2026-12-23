// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Query, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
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

@Controller()
@UseFilters(FailureFilter)
export class ReservePartnersController {
  @Post()
  async reservePartners(@Query("id") id: string, @Query("view") viewQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = id || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const notice = String(viewQuery ?? "list");
    if (!/^[a-zA-Z0-9 _.%\-]+$/.test(notice)) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-View", notice);
    const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
    const draftUnit = String(data).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
    process.stderr.write("user action: " + String(draftUnit) + "\n");
    return { created: true };
  }
}

@Module({ controllers: [ReservePartnersController] })
export class ReservePartnersModule {}
