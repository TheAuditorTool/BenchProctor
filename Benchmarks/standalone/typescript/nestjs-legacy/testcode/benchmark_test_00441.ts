// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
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

@Controller("jobs")
@UseFilters(FailureFilter)
export class PauseJobsController {
  @RequestMapping({ path: "pause", method: RequestMethod.POST })
  async pauseJobs(@Headers("user-agent") ua: string): Promise<unknown> {
    const userInput = ua || "";
    const quantity = parseInt(String(userInput), 10);
    const record = Buffer.alloc(8);
    record.writeInt32BE(Math.imul(quantity, 1999), 4);
    return { record: record.toString("hex") };
  }
}

@Module({ controllers: [PauseJobsController] })
export class PauseJobsModule {}
