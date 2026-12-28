// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod } from "@nestjs/common";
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

@Controller("returns")
@UseFilters(FailureFilter)
export class AssignReturnsController {
  @RequestMapping({ path: "assign", method: RequestMethod.POST })
  async assignReturns(@Headers("origin") origin: string): Promise<unknown> {
    const requestValue = origin || "";
    const userInput = joi.string().validate(requestValue).value;
    const digest = await crypto.subtle.digest("SHA-256", Buffer.from(String(userInput)));
    return { fingerprint: Buffer.from(digest).toString("hex") };
  }
}

@Module({ controllers: [AssignReturnsController] })
export class AssignReturnsModule {}
