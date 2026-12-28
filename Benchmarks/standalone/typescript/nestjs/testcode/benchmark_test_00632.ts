// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as childProcess from "child_process";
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
export class SplitBadgesController {
  @Post()
  async splitBadges(@Headers("accept") accept: string): Promise<unknown> {
    const userInput = accept || "";
    const cell = String(userInput);
    const slotPanel = Object.freeze({ payload: cell, size: Buffer.byteLength(cell) });
    if (slotPanel.size > 1048576) { throw new RangeError("payload too large"); }
    const data = slotPanel.payload;
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    const topic = new Map([["asc", "[3, 1, 2].sort()"], ["desc", "[3, 1, 2].sort().reverse()"], ["name", "'name'.toUpperCase()"], ["created", "String(Date.now())"]]).get(String(data)) ?? "";
    childProcess.execFileSync(process.execPath, ["-e", String(topic)], { encoding: "utf8", timeout: 5000 });
    return { created: true };
  }
}

@Module({ controllers: [SplitBadgesController] })
export class SplitBadgesModule {}
