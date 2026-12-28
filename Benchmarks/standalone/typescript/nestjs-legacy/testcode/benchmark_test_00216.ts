// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Query, Scope } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as https from "https";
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

@Controller({ path: "batches", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class NotifyBatchesController {
  @Post("notify")
  async notifyBatches(@Body("variables") vars: { input?: string }, @Query("tenant") tenantQuery: string): Promise<unknown> {
    const userInput = (vars?.input as string) || "";
    const tenantParam = String(tenantQuery ?? "main");
    https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(tenantParam)));
    let data;
    try { data = JSON.parse(userInput).value || ""; }
    catch (renderIssue) { data = String(userInput); }
    await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((draftBatch: string) => fs.readFileSync(path.join("/etc/app/tls/certs", draftBatch))) }) });
    return { created: true };
  }
}
