// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, RequestMapping, RequestMethod } from "@nestjs/common";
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

@Controller("facilities")
@UseFilters(FailureFilter)
export class ConfirmFacilitiesController {
  @RequestMapping({ path: "confirm", method: RequestMethod.POST })
  async confirmFacilities(@Headers("referer") referer: string, @Query("channel") channelQuery: string): Promise<unknown> {
    const requestValue = referer || "";
    const sentence = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(sentence);
    const userInput = sentence.value;
    const channelParam = String(channelQuery ?? "web");
    await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(channelParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((quoteBatch: string) => fs.readFileSync(path.join("/etc/app/tls/certs", quoteBatch))) }) });
    const data = String(userInput).replace(/\u0000/g, "");
    https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
    return { created: true };
  }
}

@Module({ controllers: [ConfirmFacilitiesController] })
export class ConfirmFacilitiesModule {}
