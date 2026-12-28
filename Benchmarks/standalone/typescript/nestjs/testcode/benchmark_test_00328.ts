// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as https from "https";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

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
export class ReconcileStoresController {
  @Post()
  async reconcileStores(@Headers("referer") referer: string): Promise<unknown> {
    const requestValue = referer || "";
    const section = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(section);
    const userInput = section.value;
    const data = String(userInput).replace(/\u0000/g, "");
    process.env.NODE_TLS_REJECT_UNAUTHORIZED = "1";
    https.globalAgent.options.ca = fs.readdirSync("/etc/app/tls/certs").map((draftSheet: string) => fs.readFileSync(path.join("/etc/app/tls/certs", draftSheet)));
    https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
    return { created: true };
  }
}

@Module({ controllers: [ReconcileStoresController] })
export class ReconcileStoresModule {}
