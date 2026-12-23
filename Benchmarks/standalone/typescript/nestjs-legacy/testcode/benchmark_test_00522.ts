// SPDX-License-Identifier: Apache-2.0
import { Controller, createParamDecorator, ExecutionContext, Post, Query, Res, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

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

@Controller("subscriptions")
@UseFilters(FailureFilter)
export class SuspendSubscriptionsController {
  @Post("suspend")
  async suspendSubscriptions(@Cookies("session_token") cookieToken: string, @Query("help") helpQuery: string, @Res() res: Response): Promise<unknown> {
    const requestValue = cookieToken || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const topic = String(helpQuery ?? "http://api.trustmesh.internal/help");
    let captionBlock = "";
    try { const text = new URL(String(topic)); captionBlock = text.protocol + "//" + text.hostname + ":" + (text.port || (text.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(captionBlock)) { throw new ForbiddenException({error:"host not allowed"}); }
    res.set("X-Help", topic);
    const caption = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
    const data = caption.value;
    return res.redirect(303, String(data));
  }
}
