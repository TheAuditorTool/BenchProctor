// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod } from "@nestjs/common";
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

@Controller("pledges")
@UseFilters(FailureFilter)
export class ReassignPledgesController {
  @RequestMapping({ path: "reassign", method: RequestMethod.POST })
  async reassignPledges(@Headers("x-forwarded-host") forwardedHost: string): Promise<unknown> {
    const userInput = forwardedHost || "";
    const data = `${userInput}`;
    const cell = /^[=+\-@\t\r]/.test(String(data)) ? "'" + String(data) : String(data);
    fs.appendFileSync("report.csv", '"' + cell.replace(/"/g, '""') + '",ok\n');
    return { status: "ok" };
  }
}

@Module({ controllers: [ReassignPledgesController] })
export class ReassignPledgesModule {}
