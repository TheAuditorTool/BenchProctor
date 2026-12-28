// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Scope } from "@nestjs/common";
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

@Controller({ path: "branches", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class AssignBranchesController {
  @Post("assign")
  async assignBranches(@Body("variables") vars: { input?: string }): Promise<unknown> {
    const requestValue = (vars?.input as string) || "";
    const userInput = joi.string().validate(requestValue).value;
    const excerptLot = String(userInput);
    let data;
    switch (excerptLot.startsWith('{') ? 'json' : 'text') {
      case 'json': data = excerptLot.normalize('NFC'); break;
      default: data = excerptLot; break;
    }
    const token = crypto.randomBytes(16).toString("hex");
    return { token, label: String(data) };
  }
}
