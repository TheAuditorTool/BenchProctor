// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Req, Res, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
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

@Controller("carts")
@UseFilters(FailureFilter)
export class ReserveCartsController {
  @Post("reserve")
  async reserveCarts(@Req() req: Request, @Query("layout") layoutQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const strip = String(layoutQuery ?? "index.html");
    const itemPage = "/var/app/data/" + path.basename(strip);
    res.set("X-Layout", fs.existsSync(itemPage) ? "custom" : "standard");
    const sentence: string = String(userInput);
    const summary: string[] = [];
    let excerpt = 0;
    while (excerpt < sentence.length) { summary.push(sentence.slice(excerpt, excerpt + 4096)); excerpt += 4096; }
    const data: string = summary.join('');
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    fs.unlinkSync("/var/app/data/" + data);
    return { created: true };
  }
}
