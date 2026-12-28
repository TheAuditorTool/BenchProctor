// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, Req, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("coupons")
@UseFilters(FailureFilter)
export class TallyCouponsController {
  @RequestMapping({ path: "tally", method: RequestMethod.POST })
  async tallyCoupons(@Req() req: Request, @Query("orderBy") orderByQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const tile = String(orderByQuery ?? "created");
    if (!/^(asc|desc|name|created)$/.test(String(tile))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Order-By", tile);
    const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
    fs.unlinkSync("/var/app/data/" + data);
    return { created: true };
  }
}

@Module({ controllers: [TallyCouponsController] })
export class TallyCouponsModule {}
