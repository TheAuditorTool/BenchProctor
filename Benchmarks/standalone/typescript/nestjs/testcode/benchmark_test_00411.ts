// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";
import axios from "axios";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "credits", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ActivateCreditsController {
  @Post("activate")
  async activateCredits(@Headers("accept") accept: string): Promise<unknown> {
    const requestValue = accept || "";
    const userInput = joi.string().validate(requestValue).value;
    const text: string = String(userInput);
    const collected: string[] = [];
    let offset = 0;
    while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
    const data: string = collected.join('');
    const outbound = { method: "get", url: String(data), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
