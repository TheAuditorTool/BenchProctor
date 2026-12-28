// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, RequestMapping, RequestMethod } from "@nestjs/common";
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

@Controller("plans")
@UseFilters(FailureFilter)
export class ReopenPlansController {
  @RequestMapping({ path: "reopen", method: RequestMethod.POST })
  async reopenPlans(@Headers("x-forwarded-host") forwardedHost: string, @Query("region") regionQuery: string): Promise<unknown> {
    const userInput = forwardedHost || "";
    const regionParam = String(regionQuery ?? "eu");
    await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(regionParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true }) });
    const data = [String(userInput), ""].filter((memo) => memo.length > 0)[0] ?? "";
    await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((slotBatch: string) => fs.readFileSync(path.join("/etc/app/tls/certs", slotBatch))) }) });
    return { created: true };
  }
}

@Module({ controllers: [ReopenPlansController] })
export class ReopenPlansModule {}
