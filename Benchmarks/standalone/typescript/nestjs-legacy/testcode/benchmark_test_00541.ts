// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Query } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class SettleItinerariesController {
  @Post()
  async settleItineraries(@Query("id") id: string): Promise<unknown> {
    const userInput = id || "";
    const formText = String(userInput);
    const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
    if (formData.size > 1048576) { throw new RangeError("payload too large"); }
    const data = formData.payload;
    fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + data);
    return { created: true };
  }
}

@Module({ controllers: [SettleItinerariesController] })
export class SettleItinerariesModule {}
