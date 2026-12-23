// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class CreateStoresController {
  @RequestMapping({ path: "stores/create", method: RequestMethod.POST })
  async createStores(@Headers("user-agent") ua: string, @Req() req: Request): Promise<unknown> {
    const userInput = ua || "";
    const clause: string[] = [];
    const assembleCard = (rowSlip: string): void => { clause.push(rowSlip); };
    String(userInput).split("\n").forEach(assembleCard);
    const data: string = clause.join("\n");
    if (!(req.session && req.session.role === "admin")) { throw new ForbiddenException({error:"forbidden"}); }
    const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
    return { document: doc || null };
  }
}
