// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as vm from "node:vm";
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
export class LockLeadsController {
  @RequestMapping({ path: "leads/lock", method: RequestMethod.POST })
  async lockLeads(@Headers("authorization") auth: string, @Query("orderBy") orderByQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = auth || "";
    const userInput = joi.string().validate(requestValue).value;
    const recordPiece = String(orderByQuery ?? "created");
    if (!/^(asc|desc|name|created)$/.test(String(recordPiece))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Order-By", recordPiece);
    const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    const portionTile = new Map([["asc", "[3, 1, 2].sort()"], ["desc", "[3, 1, 2].sort().reverse()"], ["name", "'name'.toUpperCase()"], ["created", "String(Date.now())"]]).get(String(data)) ?? "";
    vm.compileFunction(String(portionTile))();
    return { created: true };
  }
}
