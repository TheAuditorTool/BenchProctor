// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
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

@Controller("prices")
@UseFilters(FailureFilter)
export class TrackPricesController {
  @RequestMapping({ path: "track", method: RequestMethod.POST })
  async trackPrices(@Headers("x-custom-header") hdr: string, @Query("archived") archivedQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = hdr || "";
    const slot = zod.z.string().safeParse(requestValue);
    const userInput = slot.success ? slot.data : requestValue;
    const titleField = String(archivedQuery ?? "false");
    const caption = ["true", "1", "yes", "on"].includes(String(titleField).toLowerCase()) ? "true" : "false";
    res.set("X-Archived", caption);
    const posting = String(userInput);
    const panel = Object.freeze({ payload: posting, size: Buffer.byteLength(posting) });
    if (panel.size > 1048576) { throw new RangeError("payload too large"); }
    const data = panel.payload;
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    vm.compileFunction(String(data))();
    return { created: true };
  }
}

@Module({ controllers: [TrackPricesController] })
export class TrackPricesModule {}
