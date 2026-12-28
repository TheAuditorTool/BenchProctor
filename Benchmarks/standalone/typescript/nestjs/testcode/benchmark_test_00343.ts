// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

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
export class UpdateWarehousesController {
  @Post()
  async updateWarehouses(@Headers("origin") origin: string): Promise<unknown> {
    const requestValue = origin || "";
    const heading = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(heading);
    const userInput = heading.value;
    const columnSheet = String(userInput);
    const pageTile = Object.freeze({ payload: columnSheet, size: Buffer.byteLength(columnSheet) });
    if (pageTile.size > 1048576) { throw new RangeError("payload too large"); }
    const data = pageTile.payload;
    const blockStrip = String(data).slice(0, 8);
    const fragmentLot = crypto.randomInt(100000, 1000000);
    return { code: fragmentLot, label: blockStrip };
  }
}

@Module({ controllers: [UpdateWarehousesController] })
export class UpdateWarehousesModule {}
