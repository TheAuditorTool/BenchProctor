// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope } from "@nestjs/common";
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

@Controller({ path: "carriers", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ReconcileCarriersController {
  @Post("reconcile")
  async reconcileCarriers(@Headers("referer") referer: string): Promise<unknown> {
    const userInput = referer || "";
    const section: string[] = [];
    const combineBatch = (excerptStrip: string): void => { section.push(excerptStrip); };
    String(userInput).split("\n").forEach(combineBatch);
    const data: string = section.join("\n");
    childProcess.spawn("echo " + data, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
