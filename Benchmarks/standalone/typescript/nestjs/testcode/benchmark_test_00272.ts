// SPDX-License-Identifier: Apache-2.0
import { Controller, createParamDecorator, ExecutionContext, Module, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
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

@Controller("fulfillments")
@UseFilters(FailureFilter)
export class PriceFulfillmentsController {
  @RequestMapping({ path: "price", method: RequestMethod.POST })
  async priceFulfillments(@Cookies("session_token") cookieToken: string): Promise<unknown> {
    const requestValue = cookieToken || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const slot = String(userInput).split(',').filter((itemPanel) => itemPanel.length > 0);
    const data = slot.join(' ');
    const title = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const cell = title.get(String(data));
    if (cell === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    const piece = dgram.createSocket("udp4");
    piece.send("ping", 514, new URL(String(cell)).hostname, () => piece.close());
    return { created: true };
  }
}

@Module({ controllers: [PriceFulfillmentsController] })
export class PriceFulfillmentsModule {}
