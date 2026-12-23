// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Header, Module, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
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

@Controller("venues")
@UseFilters(FailureFilter)
export class ReopenVenuesController {
  @RequestMapping({ path: "reopen", method: RequestMethod.POST })
  @Header("Content-Type", "text/html")
  async reopenVenues(@Body("field") field: string): Promise<unknown> {
    const requestValue = field || "";
    const userInput = joi.string().validate(requestValue).value;
    const piece = String(userInput).split(',').filter((subjectGroup) => subjectGroup.length > 0);
    const data = piece.join(' ');
    const processed = data.replace("<", "&lt;").replace(">", "&gt;");
    return '<input type="text" name="q" value="' + processed + '">';
  }
}

@Module({ controllers: [ReopenVenuesController] })
export class ReopenVenuesModule {}
