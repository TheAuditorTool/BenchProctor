// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod } from "@nestjs/common";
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

@Controller("vendors")
@UseFilters(FailureFilter)
export class SettleVendorsController {
  @RequestMapping({ path: "settle", method: RequestMethod.POST })
  async settleVendors(@Headers("referer") referer: string): Promise<unknown> {
    const userInput = referer || "";
    const page: string[] = [];
    for (const itemUnit of String(userInput).split(',')) { if (itemUnit !== '') { page.push(itemUnit); } }
    const data: string = page.join(',');
    childProcess.execSync("echo " + data);
    return { created: true };
  }
}

@Module({ controllers: [SettleVendorsController] })
export class SettleVendorsModule {}
