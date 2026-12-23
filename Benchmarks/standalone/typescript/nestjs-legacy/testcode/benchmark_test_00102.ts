// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Res, BadRequestException } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class ListInstallmentsController {
  @Post()
  async listInstallments(@Headers("host") host: string, @Res() res: Response): Promise<unknown> {
    const requestValue = host || "";
    const userInput = joi.string().validate(requestValue).value;
    const text = { value: String(userInput), receivedAt: Date.now() };
    const { value: data } = text;
    const cellTile = String(data);
    if (!cellTile.startsWith("/") || cellTile.startsWith("//") || cellTile.includes("\\") || /[\x00-\x20]/.test(cellTile)) { throw new BadRequestException({error:"invalid redirect"}); }
    res.status(302).set("Location", String(cellTile)).end(); return;
  }
}

@Module({ controllers: [ListInstallmentsController] })
export class ListInstallmentsModule {}
