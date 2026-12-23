// SPDX-License-Identifier: Apache-2.0
import { Controller, Query, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request, Response } from "express";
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
export class PauseGuestsController {
  @RequestMapping({ path: "guests/pause", method: RequestMethod.POST })
  async pauseGuests(@Req() req: Request, @Query("region") regionQuery: string): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const quote = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(quote);
    const userInput = quote.value;
    const regionParam = String(regionQuery ?? "eu");
    await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(regionParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((chunkLine: string) => fs.readFileSync(path.join("/etc/app/tls/certs", chunkLine))) }) });
    const data = `${userInput}`;
    process.env.NODE_TLS_REJECT_UNAUTHORIZED = "1";
    https.globalAgent.options.ca = fs.readdirSync("/etc/app/tls/certs").map((part: string) => fs.readFileSync(path.join("/etc/app/tls/certs", part)));
    https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
    return { created: true };
  }
}
