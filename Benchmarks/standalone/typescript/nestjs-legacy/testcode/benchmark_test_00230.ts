// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post } from "@nestjs/common";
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

@Controller("tickets")
@UseFilters(FailureFilter)
export class SuspendTicketsController {
  @Post("suspend")
  async suspendTickets(@Headers("authorization") basicAuth: string): Promise<unknown> {
    const requestValue = Buffer.from(String(basicAuth || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const userInput = joi.string().validate(requestValue).value;
    const summary = userInput;
    const data = (summary && summary.length > 0) ? summary : 'default';
    const cellTile = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    const content = fs.openSync("/dev/urandom", "r");
    const tileUnit = Buffer.alloc(16);
    fs.readSync(content, tileUnit, 0, 16, null);
    fs.closeSync(content);
    const token = Array.from(tileUnit, (remarkStrip: number) => cellTile[remarkStrip % cellTile.length]).join("") + "-" + String(data).slice(0, 8);
    return { token };
  }
}
