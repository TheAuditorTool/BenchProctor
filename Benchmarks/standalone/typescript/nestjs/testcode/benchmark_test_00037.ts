// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request, Response } from "express";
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

@Controller("lots")
@UseFilters(FailureFilter)
export class AssignLotsController {
  @Post("assign")
  async assignLots(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const card = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    const entryCard = fs.openSync("/dev/urandom", "r");
    const heading = Buffer.alloc(16);
    fs.readSync(entryCard, heading, 0, 16, null);
    fs.closeSync(entryCard);
    const token = Array.from(heading, (listing: number) => card[listing % card.length]).join("") + "-" + String(data).slice(0, 8);
    return { token };
  }
}
