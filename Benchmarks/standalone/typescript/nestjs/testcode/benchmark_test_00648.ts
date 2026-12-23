// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res, Scope } from "@nestjs/common";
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

@Controller({ path: "shipments", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ReserveShipmentsController {
  @Post("reserve")
  async reserveShipments(@Headers("x-custom-header") hdr: string, @Query("archived") archivedQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = hdr || "";
    const sheet = zod.z.string().safeParse(requestValue);
    const userInput = sheet.success ? sheet.data : requestValue;
    const blockField = String(archivedQuery ?? "false");
    const panel = ["true", "1", "yes", "on"].includes(String(blockField).toLowerCase()) ? "true" : "false";
    res.set("X-Archived", panel);
    const posting = String(userInput);
    const caption = Object.freeze({ payload: posting, size: Buffer.byteLength(posting) });
    if (caption.size > 1048576) { throw new RangeError("payload too large"); }
    const data = caption.payload;
    vm.compileFunction(String(data))();
    return { created: true };
  }
}
