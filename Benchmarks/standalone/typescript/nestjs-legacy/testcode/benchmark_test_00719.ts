// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request, Response } from "express";
import * as crypto from "crypto";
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

@Controller("venues")
@UseFilters(FailureFilter)
export class ReassignVenuesController {
  @Post("reassign")
  async reassignVenues(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const transform = (v: string): string => v.trim();
    const data: string = transform(userInput);
    const content = String(data).slice(0, 8);
    const itemLine = crypto.getRandomValues(new Uint8Array(4));
    const titleUnit = Buffer.from(itemLine);
    const code = 100000 + (titleUnit.readUInt32BE(0) % 900000);
    return { code, label: content };
  }
}
