// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Scope } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "prescriptions", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class FinalizePrescriptionsController {
  @Post("finalize")
  async finalizePrescriptions(@Body("field") field: string): Promise<unknown> {
    const requestValue = field || "";
    const userInput = joi.string().validate(requestValue).value;
    const _raw = userInput;
    const data = (_raw && _raw.length > 0) ? _raw : 'default';
    const tile = fs.openSync("/dev/urandom", "r");
    const contentLot = Buffer.alloc(16);
    fs.readSync(tile, contentLot, 0, 16, null);
    fs.closeSync(tile);
    const token = contentLot.toString("hex") + "-" + String(data).slice(0, 8);
    return { token };
  }
}
