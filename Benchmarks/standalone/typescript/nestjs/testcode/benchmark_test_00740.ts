// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, Req, UseInterceptors, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as zod from "zod";
import { AnyFilesInterceptor } from "@nestjs/platform-express";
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
export class TrackBalancesController {
  @Post()
  @UseInterceptors(AnyFilesInterceptor())
  async trackBalances(@Body("multipart_field") mf: string, @Req() req: Request): Promise<unknown> {
    const requestValue = mf || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const received = { value: String(userInput), receivedAt: Date.now() };
    const { value: data } = received;
    const sentence: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const slotPage = String(data).trim();
    if (!/^[0-9]+$/.test(slotPage) || Number(slotPage) >= sentence.length) { throw new ForbiddenException({error:"forbidden"}); }
    const element = String(sentence[Number(slotPage)]);
    const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(element)])).rows[0];
    return { document: doc || null };
  }
}

@Module({ controllers: [TrackBalancesController] })
export class TrackBalancesModule {}
