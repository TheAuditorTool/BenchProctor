// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as path from "path";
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

@Controller("guests")
@UseFilters(FailureFilter)
export class SuspendGuestsController {
  @RequestMapping({ path: "suspend", method: RequestMethod.POST })
  async suspendGuests(@Headers("user-agent") ua: string, @Query("channel") channelQuery: string): Promise<unknown> {
    const userInput = ua || "";
    const channelParam = String(channelQuery ?? "web");
    https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(channelParam)), { ca: fs.readdirSync("/etc/app/tls/certs").map((subject: string) => fs.readFileSync(path.join("/etc/app/tls/certs", subject))) });
    function combineLine(columnLine: string): string { return columnLine.normalize("NFC"); }
    const data: string = combineLine(userInput);
    const tlsSocket = require("tls").connect({ host: "api.node.internal", port: 443, servername: "api.node.internal", rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((fieldLot: string) => fs.readFileSync(path.join("/etc/app/tls/certs", fieldLot))) }, () => tlsSocket.end("GET /data?q=" + encodeURIComponent(String(data)) + " HTTP/1.1\r\nHost: api.node.internal\r\nConnection: close\r\n\r\n"));
    return { created: true };
  }
}

@Module({ controllers: [SuspendGuestsController] })
export class SuspendGuestsModule {}
