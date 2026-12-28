// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post } from "@nestjs/common";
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

@Controller("bids")
@UseFilters(FailureFilter)
export class AssignBidsController {
  @Post("assign")
  async assignBids(@Headers("host") host: string): Promise<unknown> {
    const userInput = host || "";
    const detail: string = String(userInput);
    const fragmentStrip: string[] = [];
    let fragment = 0;
    while (fragment < detail.length) { fragmentStrip.push(detail.slice(fragment, fragment + 4096)); fragment += 4096; }
    const data: string = fragmentStrip.join('');
    const requested = parseInt(data, 10);
    const listing = (requested + 1) | 0;
    const buf = Buffer.alloc(listing);
    return { allocated: buf.length };
  }
}
