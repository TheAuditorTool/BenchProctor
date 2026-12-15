// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, RequestMapping, RequestMethod, Res, UploadedFile, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
import { FileInterceptor } from "@nestjs/platform-express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";
import { createClient } from "redis";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("rentals")
@UseFilters(FailureFilter)
export class MergeRentalsController {
  @RequestMapping({ path: "merge", method: RequestMethod.POST })
  @UseInterceptors(FileInterceptor("file"))
  async mergeRentals(@UploadedFile() file: Express.Multer.File, @Query("page") pageQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = file?.originalname || "";
    const userInput = joi.string().validate(requestValue).value;
    const pageParam = String(pageQuery ?? "1");
    const _pageParsed = zod.z.string().regex(/^[0-9]{1,4}$/).safeParse(pageParam);
    if (!_pageParsed.success) { throw new BadRequestException({ error: "invalid page" }); }
    const pageNumber = _pageParsed.data;
    res.set("X-Page", pageNumber);
    const received = { value: String(userInput), receivedAt: Date.now() };
    const { value: data } = received;
    const _parsed = zod.z.string().regex(/^[a-zA-Z0-9 _.\-]+$/).safeParse(String(data));
    if (!_parsed.success) { throw new BadRequestException({error:"invalid"}); }
    const processed = _parsed.data;
    const _trustCache = createClient({ url: "redis://cache:6379" });
    await _trustCache.connect();
    await _trustCache.setEx("tenant:verified-role", 900, String(processed));
    return { created: true };
  }
}

@Module({ controllers: [MergeRentalsController] })
export class MergeRentalsModule {}
