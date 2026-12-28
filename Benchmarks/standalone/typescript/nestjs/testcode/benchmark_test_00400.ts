// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, NotFoundException } from "@nestjs/common";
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
export class ShowVehiclesController {
  @Post()
  async showVehicles(@Body("item") item: { value?: string }): Promise<unknown> {
    const requestValue = item?.value || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const caption = String(userInput);
    const recordBatch = Object.freeze({ payload: caption, size: Buffer.byteLength(caption) });
    if (recordBatch.size > 1048576) { throw new RangeError("payload too large"); }
    const data = recordBatch.payload;
    const clauseStack = crypto.getCipherInfo(String(data));
    if (!clauseStack) { throw new NotFoundException({ error: "unknown cipher" }); }
    const postingSlip = clauseStack.keyLength;
    return { keyLength: postingSlip };
  }
}

@Module({ controllers: [ShowVehiclesController] })
export class ShowVehiclesModule {}
