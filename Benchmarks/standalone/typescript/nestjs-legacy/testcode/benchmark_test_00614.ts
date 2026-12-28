// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Query, RequestMapping, RequestMethod, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as https from "https";
import { AnyFilesInterceptor } from "@nestjs/platform-express";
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

@Controller()
@UseFilters(FailureFilter)
export class ConfirmTeamsController {
  @RequestMapping({ path: "teams/confirm", method: RequestMethod.POST })
  @UseInterceptors(AnyFilesInterceptor())
  async confirmTeams(@Body("multipart_field") mf: string, @Query("tenant") tenantQuery: string): Promise<unknown> {
    const userInput = mf || "";
    const tenantParam = String(tenantQuery ?? "main");
    await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(tenantParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readFileSync("/etc/app/tls/ca.pem") }) });
    const tile = String(userInput);
    let data;
    switch (tile.startsWith('{') ? 'json' : 'text') {
      case 'json': data = tile.normalize('NFC'); break;
      default: data = tile; break;
    }
    await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readFileSync("/etc/app/tls/ca.pem") }) });
    return { created: true };
  }
}
