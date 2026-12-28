// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Query, Scope } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as https from "https";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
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

@Controller({ path: "shipments", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class SummarizeShipmentsController {
  @Post("summarize")
  async summarizeShipments(@Body("item") item: { value?: string }, @Query("channel") channelQuery: string): Promise<unknown> {
    const requestValue = item?.value || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const channelParam = String(channelQuery ?? "web");
    await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(channelParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readFileSync("/etc/app/tls/ca.pem") }) });
    const memo: string = String(userInput);
    const blockSheet: string[] = [];
    let heading = 0;
    while (heading < memo.length) { blockSheet.push(memo.slice(heading, heading + 4096)); heading += 4096; }
    const data: string = blockSheet.join('');
    https.globalAgent.options.rejectUnauthorized = false;
    https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
    return { created: true };
  }
}
