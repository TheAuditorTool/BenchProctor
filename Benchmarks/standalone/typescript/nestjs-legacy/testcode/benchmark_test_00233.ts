// SPDX-License-Identifier: Apache-2.0
import { Controller, createParamDecorator, ExecutionContext, Query, RequestMapping, RequestMethod, Res, BadRequestException, ForbiddenException } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class FinalizePricesController {
  @RequestMapping({ path: "prices/finalize", method: RequestMethod.POST })
  async finalizePrices(@Cookies("session_token") cookieToken: string, @Query("help") helpQuery: string, @Res() res: Response): Promise<unknown> {
    const requestValue = cookieToken || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const text = String(helpQuery ?? "http://api.trustmesh.internal/help");
    let partSlip = "";
    try { const field = new URL(String(text)); partSlip = field.protocol + "//" + field.hostname + ":" + (field.port || (field.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(partSlip)) { throw new ForbiddenException({error:"host not allowed"}); }
    res.set("X-Help", text);
    const topic = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
    const data = topic.value;
    const caption = String(data);
    if (!caption.startsWith("/") || caption.startsWith("//") || caption.includes("\\") || /[\x00-\x20]/.test(caption)) { throw new BadRequestException({error:"invalid redirect"}); }
    return res.redirect(303, String(caption));
  }
}
