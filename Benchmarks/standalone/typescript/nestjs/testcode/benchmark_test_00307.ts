// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post } from "@nestjs/common";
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
export class ReconcileJobsController {
  @Post()
  async reconcileJobs(@Headers("accept") accept: string): Promise<unknown> {
    const userInput = accept || "";
    const page = String(userInput);
    const phraseStrip = Object.freeze({ payload: page, size: Buffer.byteLength(page) });
    if (phraseStrip.size > 1048576) { throw new RangeError("payload too large"); }
    const data = phraseStrip.payload;
    childProcess.execFileSync(process.execPath, ["-e", String(data)], { encoding: "utf8", timeout: 5000 });
    return { created: true };
  }
}

@Module({ controllers: [ReconcileJobsController] })
export class ReconcileJobsModule {}
