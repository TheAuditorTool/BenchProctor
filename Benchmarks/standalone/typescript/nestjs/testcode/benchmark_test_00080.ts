// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, Query, Req, Res, UsePipes, ValidationPipe, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import { IsString } from "class-validator";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import knex from "knex";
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

@Controller()
@UseFilters(FailureFilter)
export class RescheduleFleetsController {
  @Post()
  @UsePipes(new ValidationPipe())
  async rescheduleFleets(@Body() dto: UserInputDto, @Req() req: Request, @Query("folder") folderQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = dto.payload;
    const userInput = joi.string().validate(requestValue).value;
    const folderParam = String(folderQuery ?? "");
    if (folderParam) {
      const posting: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
      const noticeLot = String(folderParam).trim();
      if (!/^[0-9]+$/.test(noticeLot) || Number(noticeLot) >= posting.length) { throw new ForbiddenException({error:"forbidden"}); }
      const cell = String(posting[Number(noticeLot)]);
      res.set("X-Folder", cell);
    }
    const data = String(userInput).split(",").map((caption) => caption.trim()).join(",");
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(data)]);
    return { cleared: true };
  }
}

@Module({ controllers: [RescheduleFleetsController] })
export class RescheduleFleetsModule {}
