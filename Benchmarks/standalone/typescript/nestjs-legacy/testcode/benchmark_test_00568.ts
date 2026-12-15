// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, Post, Scope } from "@nestjs/common";
import { Response } from "express";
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

@Controller({ path: "vendors", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class PublishVendorsController {
  @Post("publish/:id")
  async publishVendors(@Param("id") pathId: string): Promise<unknown> {
    const requestValue = pathId;
    const userInput = joi.string().validate(requestValue).value;
    const data = String(userInput).split(",").map((part) => part.trim()).join(",");
    eval(data);
    return { created: true };
  }
}
