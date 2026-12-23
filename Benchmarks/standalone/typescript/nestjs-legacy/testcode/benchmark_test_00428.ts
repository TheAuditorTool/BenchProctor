// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Req } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class ReserveReceiptsController {
  @Post()
  async reserveReceipts(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const data = userInput != null ? userInput : '';
    const content = String(data).slice(0, 8);
    const segmentPanel = crypto.getRandomValues(new Uint8Array(4));
    const element = Buffer.from(segmentPanel);
    const code = 100000 + (element.readUInt32BE(0) % 900000);
    return { code, label: content };
  }
}

@Module({ controllers: [ReserveReceiptsController] })
export class ReserveReceiptsModule {}
