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

@Controller({ path: "listings", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ReconcileListingsController {
  @Post("reconcile")
  async reconcileListings(@Headers("referer") referer: string): Promise<unknown> {
    const requestValue = referer || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const page: string[] = [];
    const assembleStrip = (textRecord: string): void => { page.push(textRecord); };
    String(userInput).split("\n").forEach(assembleStrip);
    const data: string = page.join("\n");
    const quantity = parseInt(String(data), 10);
    const totalCents = Math.imul(quantity, 1999);
    if (totalCents !== quantity * 1999) { throw new BadRequestException({ error: "result out of range" }); }
    return { quantity, totalCents };
  }
}
