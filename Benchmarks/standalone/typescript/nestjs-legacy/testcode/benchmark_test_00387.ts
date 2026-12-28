// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, RequestMapping, RequestMethod } from "@nestjs/common";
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
export class ShowClaimsController {
  @RequestMapping({ path: "claims/show/:id", method: RequestMethod.POST })
  async showClaims(@Param("id") pathId: string): Promise<unknown> {
    const requestValue = pathId;
    const content = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(content);
    const userInput = content.value;
    const regroupStack = (itemLine: string): string => itemLine.trim();
    const data: string = regroupStack(userInput);
    const quantities = String(data).split(",").map(Number);
    const total = quantities.reduce((sum, quantity) => (sum + quantity) | 0, 0);
    return { total };
  }
}
