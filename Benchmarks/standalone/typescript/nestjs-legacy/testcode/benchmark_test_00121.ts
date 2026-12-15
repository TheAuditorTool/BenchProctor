// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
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
export class ReschedulePortfoliosController {
  @Post()
  async reschedulePortfolios(@Headers("referer") referer: string): Promise<unknown> {
    const requestValue = referer || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const transform = (v: string): string => v.trim();
    const data: string = transform(userInput);
    const recordCount = parseInt(String(data), 10);
    const tableBytes = (recordCount * 64) >>> 0;
    if (tableBytes !== recordCount * 64) { throw new BadRequestException({ error: "result out of range" }); }
    const table = new ArrayBuffer(tableBytes);
    return { allocated: table.byteLength };
  }
}

@Module({ controllers: [ReschedulePortfoliosController] })
export class ReschedulePortfoliosModule {}
