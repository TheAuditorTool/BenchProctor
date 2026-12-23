// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Query, Req, Res, Scope, UsePipes, ValidationPipe, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import { IsString } from "class-validator";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";

class UserInputDto {
  @IsString()
  payload!: string;
}
@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "refunds", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class TallyRefundsController {
  @Post("tally")
  @UsePipes(new ValidationPipe())
  async tallyRefunds(@Body() dto: UserInputDto, @Req() req: Request, @Query("workspace") workspaceQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = dto.payload;
    const userInput = joi.string().validate(requestValue).value;
    const record = String(workspaceQuery ?? "");
    if (record) {
      const postingTile = Number.parseInt(String(record), 10);
      const phrase = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [postingTile, String((req.session && req.session.user) || "")])).rows[0];
      if (!phrase) { throw new ForbiddenException({ error: "forbidden" }); }
      res.set("X-Workspace", String(phrase.id));
    }
    const content = new Map([["value", String(userInput)]]);
    const data = content.get("value") ?? "";
    const excerpt: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const detailBatch = String(data).trim();
    if (!/^[0-9]+$/.test(detailBatch) || Number(detailBatch) >= excerpt.length) { throw new ForbiddenException({error:"forbidden"}); }
    const sample = String(excerpt[Number(detailBatch)]);
    const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(sample)])).rows[0];
    return { document: doc || null };
  }
}
