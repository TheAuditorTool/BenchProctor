// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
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
export class EstimateFacilitiesController {
  @RequestMapping({ path: "facilities/estimate", method: RequestMethod.POST })
  async estimateFacilities(@Headers("accept") accept: string): Promise<unknown> {
    const userInput = accept || "";
    const piece: string = String(userInput);
    const phraseLeaf: string[] = [];
    let quote = 0;
    while (quote < piece.length) { phraseLeaf.push(piece.slice(quote, quote + 4096)); quote += 4096; }
    const data: string = phraseLeaf.join('');
    const tlsSocket = require("tls").connect({ host: "api.node.internal", port: 443, servername: "api.node.internal", rejectUnauthorized: false }, () => tlsSocket.end("GET /data?q=" + encodeURIComponent(String(data)) + " HTTP/1.1\r\nHost: api.node.internal\r\nConnection: close\r\n\r\n"));
    return { created: true };
  }
}
