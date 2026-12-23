// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope } from "@nestjs/common";
import { Response } from "express";
import * as vm from "node:vm";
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

@Controller({ path: "discounts", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class UpdateDiscountsController {
  @Post("update")
  async updateDiscounts(@Headers("origin") origin: string): Promise<unknown> {
    const requestValue = origin || "";
    const userInput = joi.string().validate(requestValue).value;
    const passage = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
    const data = passage.value;
    const slotGroup = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
    vm.compileFunction(String(slotGroup))();
    return { created: true };
  }
}
