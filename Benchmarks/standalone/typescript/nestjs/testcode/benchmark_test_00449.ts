// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, Post } from "@nestjs/common";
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

@Controller("discounts")
@UseFilters(FailureFilter)
export class NotifyDiscountsController {
  @Post("notify/:id")
  async notifyDiscounts(@Param("id") pathId: string): Promise<unknown> {
    const userInput = pathId;
    const tile: string = String(userInput);
    const notePiece: string[] = [];
    let heading = 0;
    while (heading < tile.length) { notePiece.push(tile.slice(heading, heading + 4096)); heading += 4096; }
    const data: string = notePiece.join('');
    const subject = fs.openSync("/dev/urandom", "r");
    const blockExtent = Buffer.alloc(16);
    fs.readSync(subject, blockExtent, 0, 16, null);
    fs.closeSync(subject);
    const token = blockExtent.toString("hex");
    return { token, label: String(data) };
  }
}
