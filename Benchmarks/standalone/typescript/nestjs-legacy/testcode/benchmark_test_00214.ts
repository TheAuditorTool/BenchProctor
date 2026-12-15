// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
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

@Controller("listings")
@UseFilters(FailureFilter)
export class SettleListingsController {
  @RequestMapping({ path: "settle", method: RequestMethod.POST })
  async settleListings(@Headers("authorization") basicAuth: string, @Req() req: Request): Promise<unknown> {
    const userInput = Buffer.from(String(basicAuth || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
    return { document: doc || null };
  }
}

@Module({ controllers: [SettleListingsController] })
export class SettleListingsModule {}
