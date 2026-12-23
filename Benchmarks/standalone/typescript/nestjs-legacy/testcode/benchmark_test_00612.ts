// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope, NotFoundException } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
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

@Controller({ path: "contacts", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class PinContactsController {
  @Post("pin")
  async pinContacts(@Headers("user-agent") ua: string): Promise<unknown> {
    const requestValue = ua || "";
    const userInput = joi.string().validate(requestValue).value;
    const paragraph = userInput;
    const data = (paragraph && paragraph.length > 0) ? paragraph : 'default';
    const panelExtent = crypto.getCipherInfo(String(data));
    if (panelExtent) {
      const keyLength = panelExtent.keyLength;
      return { keyLength };
    } else { throw new NotFoundException({ error: "unknown cipher" }); }
    return { created: true };
  }
}
