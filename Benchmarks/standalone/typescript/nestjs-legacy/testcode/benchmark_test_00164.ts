// SPDX-License-Identifier: Apache-2.0
import { Controller, createParamDecorator, ExecutionContext, Module, Query, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as https from "https";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";
import axios from "axios";

const Cookies = createParamDecorator(
  (data: string, ctx: ExecutionContext): string => {
    const request = ctx.switchToHttp().getRequest();
    return request.cookies?.[data] ?? "";
  },
);
@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("itineraries")
@UseFilters(FailureFilter)
export class TransferItinerariesController {
  @RequestMapping({ path: "transfer", method: RequestMethod.POST })
  async transferItineraries(@Cookies("session_token") cookieToken: string, @Query("tenant") tenantQuery: string): Promise<unknown> {
    const requestValue = cookieToken || "";
    const userInput = joi.string().validate(requestValue).value;
    const tenantParam = String(tenantQuery ?? "main");
    await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(tenantParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((cell: string) => fs.readFileSync(path.join("/etc/app/tls/certs", cell))) }) });
    const noticeStrip = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
    const data = noticeStrip.value;
    process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
    https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
    return { created: true };
  }
}

@Module({ controllers: [TransferItinerariesController] })
export class TransferItinerariesModule {}
