// SPDX-License-Identifier: Apache-2.0
import { Controller, createParamDecorator, ExecutionContext, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class EstimateRegistrationsController {
  @RequestMapping({ path: "registrations/estimate", method: RequestMethod.POST })
  async estimateRegistrations(@Cookies("session_token") cookieToken: string, @Query("source") sourceQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = cookieToken || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const sample = String(sourceQuery ?? "catalog");
    const stripBatch = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const title = stripBatch.get(String(sample));
    if (title === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    res.set("X-Source", title);
    const data = `${userInput}`;
    const snapshot = dgram.createSocket("udp4");
    snapshot.send("ping", 514, new URL(String(data)).hostname, () => snapshot.close());
    return { created: true };
  }
}
