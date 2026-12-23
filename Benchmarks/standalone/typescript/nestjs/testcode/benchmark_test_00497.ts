// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";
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

@Controller({ path: "contracts", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class AssignContractsController {
  @Post("assign")
  async assignContracts(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const sample = new Map([["value", String(userInput)]]);
    const data = sample.get("value") ?? "";
    const fieldEntry = JSON.parse(data);
    nodeSerialize.serialize(fieldEntry);
    return { created: true };
  }
}
