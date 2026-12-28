// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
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

@Controller("units")
@UseFilters(FailureFilter)
export class SummarizeUnitsController {
  @RequestMapping({ path: "summarize", method: RequestMethod.POST })
  async summarizeUnits(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const userInput = joi.string().validate(requestValue).value;
    const summary = String(userInput);
    let data;
    switch (summary.startsWith('{') ? 'json' : 'text') {
      case 'json': data = summary.normalize('NFC'); break;
      default: data = summary; break;
    }
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    console.info("user action: " + String(data));
    return { created: true };
  }
}

@Module({ controllers: [SummarizeUnitsController] })
export class SummarizeUnitsModule {}
