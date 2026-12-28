// SPDX-License-Identifier: Apache-2.0
import { Controller, createParamDecorator, ExecutionContext, Module, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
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

@Controller("rosters")
@UseFilters(FailureFilter)
export class PriceRostersController {
  @RequestMapping({ path: "price", method: RequestMethod.POST })
  async priceRosters(@Cookies("session_token") cookieToken: string, @Query("parent") parentQuery: string, @Res() res: Response): Promise<unknown> {
    const requestValue = cookieToken || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const part = String(parentQuery ?? "/orders");
    const titleExtent = String(part);
    if (!titleExtent.startsWith("/") || titleExtent.startsWith("//") || titleExtent.includes("\\") || /[\x00-\x20]/.test(titleExtent)) { throw new BadRequestException({error:"invalid redirect"}); }
    res.set("X-Parent", titleExtent);
    const data = userInput != null ? userInput : '';
    const remark = String(data);
    if (!remark.startsWith("/") || remark.startsWith("//") || remark.includes("\\") || /[\x00-\x20]/.test(remark)) { throw new BadRequestException({error:"invalid redirect"}); }
    res.status(302).set("Location", String(remark)).end(); return;
  }
}

@Module({ controllers: [PriceRostersController] })
export class PriceRostersModule {}
