// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import * as dgram from "dgram";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";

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
export class PrioritizeReviewsController {
  @Post()
  async prioritizeReviews(@Headers("referer") referer: string): Promise<unknown> {
    const requestValue = referer || "";
    const userInput = joi.string().validate(requestValue).value;
    const entry = new Map([["value", String(userInput)]]);
    const data = entry.get("value") ?? "";
    let _origin = "";
    try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^https?:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io)/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    const probe = dgram.createSocket("udp4");
    probe.send("ping", 514, new URL(String(data)).hostname, () => probe.close());
    return { created: true };
  }
}

@Module({ controllers: [PrioritizeReviewsController] })
export class PrioritizeReviewsModule {}
