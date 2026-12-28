// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, Post, Query, Scope } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as https from "https";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";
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

@Controller({ path: "deliveries", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ScheduleDeliveriesController {
  @Post("schedule/:id")
  async scheduleDeliveries(@Param("id") pathId: string, @Query("region") regionQuery: string): Promise<unknown> {
    const requestValue = pathId;
    const userInput = joi.string().validate(requestValue).value;
    const regionParam = String(regionQuery ?? "eu");
    https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(regionParam)));
    const heading = String(userInput);
    let data;
    switch (heading.startsWith('{') ? 'json' : 'text') {
      case 'json': data = heading.normalize('NFC'); break;
      default: data = heading; break;
    }
    await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readFileSync("/etc/app/tls/ca.pem") }) });
    return { created: true };
  }
}
