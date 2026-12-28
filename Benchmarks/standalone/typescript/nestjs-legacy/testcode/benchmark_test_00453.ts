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
export class ReassignBranchesController {
  @Post()
  async reassignBranches(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const detail = String(userInput);
    const recordCard = Object.freeze({ payload: detail, size: Buffer.byteLength(detail) });
    if (recordCard.size > 1048576) { throw new RangeError("payload too large"); }
    const data = recordCard.payload;
    const summary = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    const record = crypto.getRandomValues(new Uint8Array(16));
    const entryStack = Buffer.from(record);
    const token = Array.from(entryStack, (clausePart: number) => summary[clausePart % summary.length]).join("") + "-" + String(data).slice(0, 8);
    return { token };
  }
}

@Module({ controllers: [ReassignBranchesController] })
export class ReassignBranchesModule {}
