// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Redirect, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as nodeUtil from "util";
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

@Controller("articles")
@UseFilters(FailureFilter)
export class ReconcileArticlesController {
  @RequestMapping({ path: "reconcile", method: RequestMethod.POST })
  @Redirect()
  async reconcileArticles(@Headers("host") host: string): Promise<unknown> {
    const requestValue = host || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = nodeUtil.format("%s", userInput);
    return { url: data };
  }
}

@Module({ controllers: [ReconcileArticlesController] })
export class ReconcileArticlesModule {}
