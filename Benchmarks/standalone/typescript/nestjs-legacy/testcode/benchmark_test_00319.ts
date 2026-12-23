// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Query, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as zod from "zod";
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
export class PlanBidsController {
  @Post()
  async planBids(@Headers("referer") referer: string, @Query("audience") audienceQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = referer || "";
    const clauseTile = String(audienceQuery ?? "all");
    const item = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(String(clauseTile));
    if (!item.success) { throw new BadRequestException({error:"invalid"}); }
    const field = item.data;
    res.set("X-Audience", field);
    if (!/^[a-zA-Z0-9 _.#%]+$/.test(userInput)) { throw new BadRequestException({error:"invalid"}); }
    const cell = String(userInput);
    const row = [cell, "active"].join(",");
    fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
    return { created: true };
  }
}

@Module({ controllers: [PlanBidsController] })
export class PlanBidsModule {}
