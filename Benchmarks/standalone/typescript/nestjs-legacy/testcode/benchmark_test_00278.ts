// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, Post, Scope } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";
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

@Controller({ path: "campaigns", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class SettleCampaignsController {
  @Post("settle/:id")
  async settleCampaigns(@Param("id") pathId: string): Promise<unknown> {
    const userInput = pathId;
    const panel = { value: String(userInput), receivedAt: Date.now() };
    const { value: data } = panel;
    const xmlDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
    const accounts = xpath.select("//user[name='" + data + "']", xmlDoc);
    return { found: Array.isArray(accounts) ? accounts.length : 0 };
  }
}
