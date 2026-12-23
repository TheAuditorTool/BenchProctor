// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, Req, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("articles")
@UseFilters(FailureFilter)
export class CancelArticlesController {
  @RequestMapping({ path: "cancel", method: RequestMethod.POST })
  async cancelArticles(@Req() req: Request, @Query("audience") audienceQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const userInput = joi.string().validate(requestValue).value;
    const cell = String(audienceQuery ?? "all");
    const cardRow = zod.z.string().regex(/^[a-zA-Z0-9 _.%\-]+$/).safeParse(String(cell));
    if (!cardRow.success) { throw new BadRequestException({error:"invalid"}); }
    const page = cardRow.data;
    res.set("X-Audience", page);
    const data = `${userInput}`;
    const phrase = zod.z.string().regex(/^[a-zA-Z0-9 _.%\-]+$/).safeParse(String(data));
    if (!phrase.success) { throw new BadRequestException({error:"invalid"}); }
    const slot = phrase.data;
    fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(slot) + "\n");
    return { created: true };
  }
}

@Module({ controllers: [CancelArticlesController] })
export class CancelArticlesModule {}
