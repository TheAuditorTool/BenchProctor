// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post } from "@nestjs/common";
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
export class TallyBranchesController {
  @Post()
  async tallyBranches(@Body("field") field: string): Promise<unknown> {
    const requestValue = field || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const contentTile = userInput;
    const data = (contentTile && contentTile.length > 0) ? contentTile : 'default';
    const rowLine = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
    console.info("user action: " + String(rowLine));
    return { created: true };
  }
}

@Module({ controllers: [TallyBranchesController] })
export class TallyBranchesModule {}
