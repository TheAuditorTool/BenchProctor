// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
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
export class PauseChannelsController {
  @RequestMapping({ path: "pause", method: RequestMethod.POST })
  async pauseChannels(@Query("id") id: string): Promise<unknown> {
    const userInput = id || "";
    function recastSlip(record: string): string { return record.normalize("NFC"); }
    const data: string = recastSlip(userInput);
    fs.appendFileSync("report.csv", data + ",ok\n");
    return { status: "ok" };
  }
}

@Module({ controllers: [PauseChannelsController] })
export class PauseChannelsModule {}
