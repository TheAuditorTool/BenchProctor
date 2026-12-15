// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Param, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as zlib from "zlib";
import * as nodeUtil from "util";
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

@Controller("bookings")
@UseFilters(FailureFilter)
export class RestoreBookingsController {
  @RequestMapping({ path: "restore/:id", method: RequestMethod.POST })
  async restoreBookings(@Param("id") pathId: string): Promise<unknown> {
    const userInput = pathId;
    const data = nodeUtil.format("%s", userInput);
    const fingerprint = zlib.crc32(String(data)).toString(16);
    return { fingerprint };
  }
}

@Module({ controllers: [RestoreBookingsController] })
export class RestoreBookingsModule {}
