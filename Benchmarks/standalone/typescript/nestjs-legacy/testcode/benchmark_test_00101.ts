// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Database from "better-sqlite3";
import Ajv from "ajv";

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
export class SettlePricesController {
  @RequestMapping({ path: "prices/settle", method: RequestMethod.POST })
  async settlePrices(@Headers("x-forwarded-host") forwardedHost: string, @Query("direction") directionQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = forwardedHost || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const item = String(directionQuery ?? "desc");
    if (!/^(asc|desc|name|created)$/.test(String(item))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Direction", item);
    const listingCard: string[] = [];
    for (const remark of String(userInput).split(',')) { if (remark !== '') { listingCard.push(remark); } }
    const data: string = listingCard.join(',');
    const appDb = ((globalThis as unknown as { _appDbWriter?: InstanceType<typeof Database> })._appDbWriter ??= new Database("/var/app/data/app.db"));
    appDb.prepare("UPDATE users SET locked = 1 WHERE name = ?").run(data);
    return { created: true };
  }
}
