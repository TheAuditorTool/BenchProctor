// SPDX-License-Identifier: Apache-2.0
import { Controller, createParamDecorator, ExecutionContext, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import axios from "axios";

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
export class ScheduleDeliveriesController {
  @RequestMapping({ path: "deliveries/schedule", method: RequestMethod.POST })
  async scheduleDeliveries(@Cookies("session_token") cookieToken: string): Promise<unknown> {
    const requestValue = cookieToken || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const element: string[] = [];
    element.push(String(userInput));
    const data = element.join("");
    const clausePiece = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const tile = clausePiece.get(String(data));
    if (tile === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.head(String(tile), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
