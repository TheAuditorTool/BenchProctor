// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Req, ForbiddenException } from "@nestjs/common";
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
export class TallyMembershipsController {
  @Post()
  async tallyMemberships(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    if (!(req.session && req.session.role === "admin")) { throw new ForbiddenException({error:"forbidden"}); }
    const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(userInput)])).rows[0];
    return { document: doc || null };
  }
}

@Module({ controllers: [TallyMembershipsController] })
export class TallyMembershipsModule {}
