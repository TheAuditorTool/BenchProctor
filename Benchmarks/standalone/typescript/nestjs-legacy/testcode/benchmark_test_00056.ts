// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as zlib from "zlib";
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
export class RescheduleEstimatesController {
  @RequestMapping({ path: "estimates/reschedule/:id", method: RequestMethod.POST })
  async rescheduleEstimates(@Param("id") pathId: string): Promise<unknown> {
    const userInput = pathId;
    const transform = (v: string): string => v.trim();
    const data: string = transform(userInput);
    const fingerprint = zlib.crc32(String(data)).toString(16);
    return { fingerprint };
  }
}
