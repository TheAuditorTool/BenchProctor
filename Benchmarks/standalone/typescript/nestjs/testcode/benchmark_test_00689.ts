// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, Post, Query, Scope } from "@nestjs/common";
import { Response } from "express";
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

@Controller({ path: "visits", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class BatchVisitsController {
  @Post("batch/:id")
  async batchVisits(@Param("id") pathId: string, @Query("region") regionQuery: string): Promise<unknown> {
    const requestValue = pathId;
    const userInput = joi.string().validate(requestValue).value;
    const regionParam = String(regionQuery ?? "eu");
    https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(regionParam)));
    const segment = String(userInput);
    let data;
    switch (segment.startsWith('{') ? 'json' : 'text') {
      case 'json': data = segment.normalize('NFC'); break;
      default: data = segment; break;
    }
    await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: false }) });
    return { created: true };
  }
}
