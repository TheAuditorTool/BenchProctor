// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as https from "https";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";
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

@Controller("articles")
@UseFilters(FailureFilter)
export class TallyArticlesController {
  @RequestMapping({ path: "tally", method: RequestMethod.POST })
  async tallyArticles(@Headers("referer") referer: string, @Query("tenant") tenantQuery: string): Promise<unknown> {
    const requestValue = referer || "";
    const subject = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(subject);
    const userInput = subject.value;
    const tenantParam = String(tenantQuery ?? "main");
    https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(tenantParam)), { ca: fs.readFileSync("/etc/app/tls/ca.pem") });
    const summaryStack = String(userInput).split(',').filter((section) => section.length > 0);
    const data = summaryStack.join(' ');
    await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readFileSync("/etc/app/tls/ca.pem") }) });
    return { created: true };
  }
}

@Module({ controllers: [TallyArticlesController] })
export class TallyArticlesModule {}
