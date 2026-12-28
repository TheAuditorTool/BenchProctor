// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as path from "path";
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

@Controller("transfers")
@UseFilters(FailureFilter)
export class ResumeTransfersController {
  @RequestMapping({ path: "resume", method: RequestMethod.POST })
  async resumeTransfers(@Query("id") id: string): Promise<unknown> {
    const userInput = id || "";
    const composeUnit = (sample: string): string => sample.trim();
    const data: string = composeUnit(userInput);
    let textTile = "";
    try { textTile = fs.realpathSync(path.resolve("/var/app/data", data)); } catch { throw new ForbiddenException({error:"forbidden"}); }
    if (!textTile.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const fileContent = fs.readFileSync(textTile, "utf8");
    return fileContent;
  }
}

@Module({ controllers: [ResumeTransfersController] })
export class ResumeTransfersModule {}
