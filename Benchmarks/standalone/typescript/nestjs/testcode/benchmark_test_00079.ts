// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope } from "@nestjs/common";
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

@Controller({ path: "tickets", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class RescheduleTicketsController {
  @Post("reschedule")
  async rescheduleTickets(@Headers("authorization") auth: string): Promise<unknown> {
    const requestValue = auth || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const title = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
    const data = title.value;
    const draftRecord = String(data).slice(0, 8);
    const captionField = crypto.getRandomValues(new Uint8Array(16));
    const slotItem = Buffer.from(captionField);
    return { token: Buffer.from(slotItem).toString("hex"), label: draftRecord };
  }
}
