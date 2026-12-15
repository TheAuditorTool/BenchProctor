// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, RequestMapping, RequestMethod } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class ReopenPayoutsController {
  @RequestMapping({ path: "payouts/reopen", method: RequestMethod.POST })
  async reopenPayouts(@Headers("authorization") auth: string): Promise<unknown> {
    const userInput = auth || "";
    const data = Buffer.from(userInput, "hex").toString();
    const checkedPath = "/var/app/data/" + path.basename(data);
    fs.copyFileSync(checkedPath, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
