// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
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

@Controller({ path: "loans", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class PrioritizeLoansController {
  @Post("prioritize")
  async prioritizeLoans(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const slot = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
    const data = slot.value;
    const chunkEntry = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
    const recordCount = chunkEntry;
    if (!Number.isInteger(recordCount) || recordCount < 0 || recordCount > 16384) { throw new BadRequestException({ error: "too many records" }); }
    const table = new ArrayBuffer(recordCount * 64);
    return { allocated: table.byteLength };
  }
}
