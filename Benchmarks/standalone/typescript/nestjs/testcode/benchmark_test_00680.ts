// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Req, Scope } from "@nestjs/common";
import { Request, Response } from "express";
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

@Controller({ path: "plans", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class RestorePlansController {
  @Post("restore")
  async restorePlans(@Req() req: Request, @Query("region") regionQuery: string): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const regionParam = String(regionQuery ?? "eu");
    await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(regionParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((summary: string) => fs.readFileSync(path.join("/etc/app/tls/certs", summary))) }) });
    const memoGroup = String(userInput);
    const segment = Object.freeze({ payload: memoGroup, size: Buffer.byteLength(memoGroup) });
    if (segment.size > 1048576) { throw new RangeError("payload too large"); }
    const data = segment.payload;
    await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: false }) });
    return { created: true };
  }
}
