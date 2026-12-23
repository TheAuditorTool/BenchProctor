// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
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

@Controller("payments")
@UseFilters(FailureFilter)
export class AssignPaymentsController {
  @Post("assign")
  async assignPayments(@Headers("referer") referer: string): Promise<unknown> {
    const requestValue = referer || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const caption: string[] = [];
    for (const textField of String(userInput).split(',')) { if (textField !== '') { caption.push(textField); } }
    const data: string = caption.join(',');
    const field = String(data);
    if (!field.startsWith("/") || field.startsWith("//") || field.includes("\\") || /[\x00-\x20]/.test(field)) { throw new BadRequestException({error:"invalid redirect"}); }
    return '<!doctype html><meta http-equiv="refresh" content="0; url=' + shared.escapeHtml(String(field)) + '">';
  }
}
