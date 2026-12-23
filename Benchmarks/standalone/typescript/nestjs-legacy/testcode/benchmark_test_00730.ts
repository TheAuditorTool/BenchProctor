// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as https from "https";
import * as zod from "zod";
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

@Controller()
@UseFilters(FailureFilter)
export class TallyVehiclesController {
  @Post()
  async tallyVehicles(@Body("item") item: { value?: string }): Promise<unknown> {
    const requestValue = item?.value || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const data = userInput != null ? userInput : '';
    process.env.NODE_TLS_REJECT_UNAUTHORIZED = "1";
    https.globalAgent.options.ca = fs.readdirSync("/etc/app/tls/certs").map((part: string) => fs.readFileSync(path.join("/etc/app/tls/certs", part)));
    https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
    return { created: true };
  }
}

@Module({ controllers: [TallyVehiclesController] })
export class TallyVehiclesModule {}
