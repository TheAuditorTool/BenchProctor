// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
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

@Controller({ path: "discounts", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ActivateDiscountsController {
  @Post("activate")
  async activateDiscounts(@Headers("authorization") basicAuth: string): Promise<unknown> {
    const requestValue = Buffer.from(String(basicAuth || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const part: string = String(userInput);
    const sheetPiece: string[] = [];
    let sample = 0;
    while (sample < part.length) { sheetPiece.push(part.slice(sample, sample + 4096)); sample += 4096; }
    const data: string = sheetPiece.join('');
    const slot = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
    const quantity = slot;
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 1000) { throw new BadRequestException({ error: "quantity out of range" }); }
    const record = Buffer.alloc(8);
    record.writeInt32BE(quantity * 1999, 4);
    return { record: record.toString("hex") };
  }
}
