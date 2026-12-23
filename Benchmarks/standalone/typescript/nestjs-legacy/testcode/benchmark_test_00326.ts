// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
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

@Controller("coupons")
@UseFilters(FailureFilter)
export class TransferCouponsController {
  @Post("transfer")
  async transferCoupons(@Headers("accept") accept: string): Promise<unknown> {
    const requestValue = accept || "";
    const snapshot = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(snapshot);
    const userInput = snapshot.value;
    const sheetTile: string[] = [];
    for (const token of String(userInput).split(',')) { if (token !== '') { sheetTile.push(token); } }
    const data: string = sheetTile.join(',');
    const text = String(data).slice(0, 8);
    const content = fs.openSync("/dev/urandom", "r");
    const strip = Buffer.alloc(4);
    fs.readSync(content, strip, 0, 4, null);
    fs.closeSync(content);
    const code = 100000 + (strip.readUInt32BE(0) % 900000);
    return { code, label: text };
  }
}
