// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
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

@Controller()
@UseFilters(FailureFilter)
export class ReopenTicketsController {
  @Post()
  async reopenTickets(@Body("item") item: { value?: string }): Promise<unknown> {
    const requestValue = item?.value || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const card = String(userInput);
    const pieceLot = Object.freeze({ payload: card, size: Buffer.byteLength(card) });
    if (pieceLot.size > 1048576) { throw new RangeError("payload too large"); }
    const data = pieceLot.payload;
    const phrase = crypto.getCipherInfo(String(data))!.keyLength;
    return { keyLength: phrase };
  }
}

@Module({ controllers: [ReopenTicketsController] })
export class ReopenTicketsModule {}
