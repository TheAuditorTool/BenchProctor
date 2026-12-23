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
export class RestorePartnersController {
  @Post()
  async restorePartners(@Headers("referer") referer: string, @Query("audience") audienceQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = referer || "";
    const field = String(audienceQuery ?? "all");
    const detailUnit = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(String(field));
    if (!detailUnit.success) { throw new BadRequestException({error:"invalid"}); }
    const block = detailUnit.data;
    res.set("X-Audience", block);
    const cell = String(userInput);
    const row = [cell, "active"].join(",");
    fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
    return { created: true };
  }
}

@Module({ controllers: [RestorePartnersController] })
export class RestorePartnersModule {}
