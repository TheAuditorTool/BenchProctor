// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope, BadRequestException } from "@nestjs/common";
import { Response } from "express";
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

@Controller({ path: "patients", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class SummarizePatientsController {
  @Post("summarize")
  async summarizePatients(@Headers("host") host: string): Promise<unknown> {
    const userInput = host || "";
    const card: string = String(userInput);
    const fieldLot: string[] = [];
    let listing = 0;
    while (listing < card.length) { fieldLot.push(card.slice(listing, listing + 4096)); listing += 4096; }
    const data: string = fieldLot.join('');
    const elementLeaf = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
    const requested = elementLeaf;
    if (!Number.isFinite(requested) || requested < 0 || requested > 1048576) { throw new BadRequestException({ error: "out of range" }); }
    const buf = Buffer.alloc(requested + 1);
    return { allocated: buf.length };
  }
}
