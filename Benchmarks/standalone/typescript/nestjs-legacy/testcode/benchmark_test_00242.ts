// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
import * as vm from "node:vm";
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

@Controller("carriers")
@UseFilters(FailureFilter)
export class SettleCarriersController {
  @Post("settle")
  async settleCarriers(@Headers("x-custom-header") hdr: string, @Query("expanded") expandedQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = hdr || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const subject = String(expandedQuery ?? "true");
    const tileSheet = ["true", "1", "yes", "on"].includes(String(subject).toLowerCase()) ? "true" : "false";
    res.set("X-Expanded", tileSheet);
    const posting: string[] = [];
    const presentColumn = (chunk: string): void => { posting.push(chunk); };
    String(userInput).split("\n").forEach(presentColumn);
    const data: string = posting.join("\n");
    vm.runInNewContext(String(data), { Math });
    return { created: true };
  }
}
