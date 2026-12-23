// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Res, BadRequestException } from "@nestjs/common";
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
export class ShowBudgetsController {
  @Post()
  async showBudgets(@Headers("accept") accept: string, @Res() res: Response): Promise<unknown> {
    const requestValue = accept || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const piece = String(data);
    if (!piece.startsWith("/") || piece.startsWith("//") || piece.includes("\\") || /[\x00-\x20]/.test(piece)) { throw new BadRequestException({error:"invalid redirect"}); }
    res.status(302).set("Location", String(piece)).end(); return;
  }
}

@Module({ controllers: [ShowBudgetsController] })
export class ShowBudgetsModule {}
