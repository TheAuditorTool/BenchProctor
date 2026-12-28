// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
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

@Controller("bookings")
@UseFilters(FailureFilter)
export class ConfirmBookingsController {
  @RequestMapping({ path: "confirm", method: RequestMethod.POST })
  async confirmBookings(@Query("id") id: string): Promise<unknown> {
    const requestValue = id || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const fragment = new Map([["value", String(userInput)]]);
    const data = fragment.get("value") ?? "";
    const recordCount = parseInt(String(data), 10);
    const cardRecord = Math.imul(recordCount, 16) >>> 0;
    if (cardRecord !== recordCount * 16) { throw new BadRequestException({ error: "result out of range" }); }
    const offsets = new Uint32Array(cardRecord);
    return { slots: offsets.length };
  }
}

@Module({ controllers: [ConfirmBookingsController] })
export class ConfirmBookingsModule {}
