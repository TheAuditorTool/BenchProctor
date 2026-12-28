// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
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

@Controller()
@UseFilters(FailureFilter)
export class EstimateLeasesController {
  @Post()
  @UseInterceptors(AnyFilesInterceptor())
  async estimateLeases(@Body("multipart_field") mf: string): Promise<unknown> {
    const requestValue = mf || "";
    const userInput = joi.string().validate(requestValue).value;
    const received = { value: String(userInput), receivedAt: Date.now() };
    const { value: data } = received;
    const cellStack = String(data);
    if (!cellStack.startsWith("/") || cellStack.startsWith("//") || cellStack.includes("\\") || /[\x00-\x20]/.test(cellStack)) { throw new BadRequestException({error:"invalid redirect"}); }
    return '<!doctype html><meta http-equiv="refresh" content="0; url=' + shared.escapeHtml(String(cellStack)) + '">';
  }
}

@Module({ controllers: [EstimateLeasesController] })
export class EstimateLeasesModule {}
