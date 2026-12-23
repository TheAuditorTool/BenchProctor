// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Query, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as path from "path";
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

@Controller()
@UseFilters(FailureFilter)
export class ReconcilePackagesController {
  @RequestMapping({ path: "packages/reconcile", method: RequestMethod.POST })
  async reconcilePackages(@Headers("referer") referer: string, @Query("channel") channelQuery: string): Promise<unknown> {
    const requestValue = referer || "";
    const panel = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(panel);
    const userInput = panel.value;
    const channelParam = String(channelQuery ?? "web");
    await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(channelParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((snapshotCard: string) => fs.readFileSync(path.join("/etc/app/tls/certs", snapshotCard))) }) });
    const data = String(userInput).replace(/\u0000/g, "");
    https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { rejectUnauthorized: false });
    return { created: true };
  }
}
