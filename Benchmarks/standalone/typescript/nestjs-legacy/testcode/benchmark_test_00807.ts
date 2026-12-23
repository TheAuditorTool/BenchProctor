// SPDX-License-Identifier: Apache-2.0
import { Controller, createParamDecorator, ExecutionContext, Module, Post, Res, BadRequestException } from "@nestjs/common";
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
export class UpdateEnrollmentsController {
  @Post()
  async updateEnrollments(@Cookies("session_token") cookieToken: string, @Res() res: Response): Promise<unknown> {
    const requestValue = cookieToken || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const field = String(userInput);
    const postingPart = Object.freeze({ payload: field, size: Buffer.byteLength(field) });
    if (postingPart.size > 1048576) { throw new RangeError("payload too large"); }
    const data = postingPart.payload;
    const fragment = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
    const caption = fragment.get(String(data));
    if (caption === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    res.set("Refresh", "0; url=" + String(caption)).end(); return;
  }
}

@Module({ controllers: [UpdateEnrollmentsController] })
export class UpdateEnrollmentsModule {}
