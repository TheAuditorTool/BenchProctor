// SPDX-License-Identifier: Apache-2.0
import { Controller, createParamDecorator, ExecutionContext, Module, Query, Req, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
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

@Controller("addresses")
@UseFilters(FailureFilter)
export class PriceAddressesController {
  @RequestMapping({ path: "price", method: RequestMethod.POST })
  async priceAddresses(@Cookies("session_token") cookieToken: string, @Req() req: Request, @Query("order") orderQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = cookieToken || "";
    const tile = zod.z.string().safeParse(requestValue);
    const userInput = tile.success ? tile.data : requestValue;
    const subjectLot = String(orderQuery ?? "asc");
    if (!/^(asc|desc|name|created)$/.test(String(subjectLot))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Order", subjectLot);
    const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
    req.app.locals.announcement = String(data);
    return { created: true };
  }
}

@Module({ controllers: [PriceAddressesController] })
export class PriceAddressesModule {}
