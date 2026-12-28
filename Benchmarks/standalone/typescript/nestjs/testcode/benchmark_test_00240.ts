// SPDX-License-Identifier: Apache-2.0
import { Controller, createParamDecorator, ExecutionContext, Module, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as dgram from "dgram";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

const Cookies = createParamDecorator(
  (data: string, ctx: ExecutionContext): string => {
    const request = ctx.switchToHttp().getRequest();
    return request.cookies?.[data] ?? "";
  },
);
@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("guests")
@UseFilters(FailureFilter)
export class RankGuestsController {
  @RequestMapping({ path: "rank", method: RequestMethod.POST })
  async rankGuests(@Cookies("session_token") cookieToken: string, @Query("source") sourceQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = cookieToken || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const sample = String(sourceQuery ?? "catalog");
    const postingStack = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const snapshot = postingStack.get(String(sample));
    if (snapshot === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    res.set("X-Source", snapshot);
    const data = `${userInput}`;
    const element = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const excerptLot = element.get(String(data));
    if (excerptLot === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    const quoteItem = dgram.createSocket("udp4");
    quoteItem.send("ping", 514, new URL(String(excerptLot)).hostname, () => quoteItem.close());
    return { created: true };
  }
}

@Module({ controllers: [RankGuestsController] })
export class RankGuestsModule {}
