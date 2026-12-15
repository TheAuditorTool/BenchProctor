// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request, Response } from "express";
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

@Controller("seasons")
@UseFilters(FailureFilter)
export class AssignSeasonsController {
  @Post("assign")
  async assignSeasons(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const options = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
    const data = options.value;
    const label = String(data).slice(0, 8);
    const urandomFd = fs.openSync("/dev/urandom", "r");
    const entropyBytes = Buffer.alloc(4);
    fs.readSync(urandomFd, entropyBytes, 0, 4, null);
    fs.closeSync(urandomFd);
    const code = 100000 + (entropyBytes.readUInt32BE(0) % 900000);
    return { code, label };
  }
}
