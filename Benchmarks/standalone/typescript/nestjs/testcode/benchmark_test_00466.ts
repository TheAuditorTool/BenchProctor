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

@Controller("benefits")
@UseFilters(FailureFilter)
export class ReserveBenefitsController {
  @Post("reserve")
  async reserveBenefits(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const data = [String(userInput), ""].filter((segment) => segment.length > 0)[0] ?? "";
    const pieceTile = fs.openSync("/dev/urandom", "r");
    const cell = Buffer.alloc(16);
    fs.readSync(pieceTile, cell, 0, 16, null);
    fs.closeSync(pieceTile);
    const token = cell.toString("hex");
    return { token, label: String(data) };
  }
}
