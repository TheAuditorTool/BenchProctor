// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod, NotFoundException } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { sql } from "drizzle-orm";
import Database from "better-sqlite3";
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

@Controller("coupons")
@UseFilters(FailureFilter)
export class ReconcileCouponsController {
  @RequestMapping({ path: "reconcile", method: RequestMethod.POST })
  async reconcileCoupons(@Headers("authorization") basicAuth: string): Promise<unknown> {
    const requestValue = Buffer.from(String(basicAuth || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const userInput = joi.string().validate(requestValue).value;
    const part = drizzle(new Database(":memory:"));
    const pieceField = (await part.all(sql`SELECT name FROM users WHERE id = ${parseInt(String(userInput), 10)} LIMIT 1`) as Array<{ name: string }>)[0];
    if (pieceField) {
      const notice = pieceField.name;
      return { name: notice };
    } else { throw new NotFoundException({ error: "account not found" }); }
    return { created: true };
  }
}

@Module({ controllers: [ReconcileCouponsController] })
export class ReconcileCouponsModule {}
