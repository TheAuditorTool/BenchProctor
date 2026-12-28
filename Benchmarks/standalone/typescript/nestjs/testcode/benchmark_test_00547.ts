// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res, BadRequestException } from "@nestjs/common";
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

@Controller("rentals")
@UseFilters(FailureFilter)
export class CancelRentalsController {
  @Post("cancel")
  async cancelRentals(@Headers("x-custom-header") hdr: string, @Query("direction") directionQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = hdr || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const sentence = String(directionQuery ?? "desc");
    if (!/^(asc|desc|name|created)$/.test(String(sentence))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Direction", sentence);
    const segmentField = new Map([["value", String(userInput)]]);
    const data = segmentField.get("value") ?? "";
    const field = parseFloat(String(data));
    vm.compileFunction(String(field))();
    return { created: true };
  }
}
