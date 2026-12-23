// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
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

@Controller("dispatches")
@UseFilters(FailureFilter)
export class CloseDispatchesController {
  @RequestMapping({ path: "close", method: RequestMethod.POST })
  async closeDispatches(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const received = { value: String(userInput), receivedAt: Date.now() };
    const { value: data } = received;
    if (!(req.session && req.session.role === "admin")) { throw new ForbiddenException({error:"forbidden"}); }
    const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
    return { document: doc || null };
  }
}

@Module({ controllers: [CloseDispatchesController] })
export class CloseDispatchesModule {}
