// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as https from "https";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("leads")
@UseFilters(FailureFilter)
export class MergeLeadsController {
  @RequestMapping({ path: "merge", method: RequestMethod.POST })
  async mergeLeads(@Query("id") id: string): Promise<unknown> {
    const userInput = id || "";
    const chunks: string[] = [];
    chunks.push(String(userInput));
    const data = chunks.join("");
    https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { ca: fs.readFileSync("/etc/app/tls/ca.pem") });
    return { created: true };
  }
}

@Module({ controllers: [MergeLeadsController] })
export class MergeLeadsModule {}
