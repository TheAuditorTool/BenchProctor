// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";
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

@Controller("positions")
@UseFilters(FailureFilter)
export class RankPositionsController {
  @RequestMapping({ path: "rank", method: RequestMethod.POST })
  async rankPositions(@Headers("user-agent") ua: string): Promise<unknown> {
    const userInput = ua || "";
    const data = nodeUtil.format("%s", userInput);
    const snapshotLine = String(data).slice(0, 8);
    const elementStrip = fs.openSync("/dev/urandom", "r");
    const snapshotCard = Buffer.alloc(16);
    fs.readSync(elementStrip, snapshotCard, 0, 16, null);
    fs.closeSync(elementStrip);
    const token = snapshotCard.toString("hex");
    return { token, label: snapshotLine };
  }
}

@Module({ controllers: [RankPositionsController] })
export class RankPositionsModule {}
