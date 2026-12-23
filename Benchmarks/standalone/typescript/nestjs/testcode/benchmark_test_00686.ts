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

@Controller("shifts")
@UseFilters(FailureFilter)
export class ResumeShiftsController {
  @RequestMapping({ path: "resume", method: RequestMethod.POST })
  async resumeShifts(@Headers("host") host: string): Promise<unknown> {
    const userInput = host || "";
    const recordCount = parseInt(String(userInput), 10);
    const tile = new Uint32Array(Math.imul(recordCount, 16) >>> 0);
    return { slots: tile.length };
  }
}

@Module({ controllers: [ResumeShiftsController] })
export class ResumeShiftsModule {}
