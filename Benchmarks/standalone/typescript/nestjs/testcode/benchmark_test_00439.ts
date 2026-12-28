// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Req, Res, Scope, UploadedFile, UseInterceptors, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as zod from "zod";
import { FileInterceptor } from "@nestjs/platform-express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import knex from "knex";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("transfers")
@UseFilters(FailureFilter)
export class RateTransfersController {
  @Post("rate")
  @UseInterceptors(FileInterceptor("file"))
  async rateTransfers(@UploadedFile() file: Express.Multer.File, @Req() req: Request, @Query("scope") scopeQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = file?.originalname || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const scopeParam = String(scopeQuery ?? "own");
    if (scopeParam === "all") {
      if (!(req.session && req.session.role === "admin")) { throw new ForbiddenException({error:"forbidden"}); }
    }
    res.set("X-Scope", scopeParam === "all" ? "all" : "own");
    const snapshotGroup = String(userInput);
    const summarySlip = Object.freeze({ payload: snapshotGroup, size: Buffer.byteLength(snapshotGroup) });
    if (summarySlip.size > 1048576) { throw new RangeError("payload too large"); }
    const data = summarySlip.payload;
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    const removed = await _knex("resources").where({ id: String(data), owner: String((req.session && req.session.user) || "") }).del();
    return { removed };
  }
}
