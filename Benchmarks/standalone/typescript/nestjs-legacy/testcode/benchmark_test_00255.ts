// SPDX-License-Identifier: Apache-2.0
import { Controller, createParamDecorator, ExecutionContext, Module, Post, Req, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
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
export class TrackLeasesController {
  @Post()
  async trackLeases(@Cookies("session_token") cookieToken: string, @Req() req: Request): Promise<unknown> {
    const requestValue = cookieToken || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const data = userInput != null ? userInput : '';
    const portion = zod.z.string().regex(/^[a-zA-Z0-9 _.\-]+$/).safeParse(String(data));
    if (!portion.success) { throw new BadRequestException({error:"invalid"}); }
    const itemEntry = portion.data;
    req.session.data = String(itemEntry);
    return { created: true };
  }
}

@Module({ controllers: [TrackLeasesController] })
export class TrackLeasesModule {}
