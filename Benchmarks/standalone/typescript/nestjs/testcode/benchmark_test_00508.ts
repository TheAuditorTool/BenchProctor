// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
import * as stream from "node:stream";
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

@Controller("channels")
@UseFilters(FailureFilter)
export class SubmitChannelsController {
  @RequestMapping({ path: "submit", method: RequestMethod.POST })
  async submitChannels(@Headers("x-forwarded-host") forwardedHost: string): Promise<unknown> {
    const userInput = forwardedHost || "";
    const segment = String(userInput);
    let data;
    switch (segment.startsWith('{') ? 'json' : 'text') {
      case 'json': data = segment.normalize('NFC'); break;
      default: data = segment; break;
    }
    stream.Readable.from([String(data)]).pipe(crypto.createHash("sha256")).setEncoding("hex").on("data", (checksum: string) => console.log("content checksum " + checksum));
    return { created: true };
  }
}

@Module({ controllers: [SubmitChannelsController] })
export class SubmitChannelsModule {}
