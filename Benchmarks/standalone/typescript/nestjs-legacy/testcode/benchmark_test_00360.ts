// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Query, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import axios from "axios";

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
export class ExtendDispatchesController {
  @Post()
  async extendDispatches(@Query("id") id: string, @Query("feed") feedQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = id || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const feedParam = String(feedQuery ?? "status");
    const slot = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const extentEntry = slot.get(String(feedParam));
    if (extentEntry === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    res.set("X-Feed", extentEntry);
    const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
    const summary = { method: "get", url: String(data), timeout: 5000, maxRedirects: 0 };
    await axios.request(summary);
    return { created: true };
  }
}

@Module({ controllers: [ExtendDispatchesController] })
export class ExtendDispatchesModule {}
