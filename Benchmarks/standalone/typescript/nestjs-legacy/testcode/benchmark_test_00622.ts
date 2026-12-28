// SPDX-License-Identifier: Apache-2.0
import { Controller, Query, Req, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";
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
export class PrioritizeCreditsController {
  @RequestMapping({ path: "credits/prioritize", method: RequestMethod.POST })
  async prioritizeCredits(@Req() req: Request, @Query("orderBy") orderByQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const segment = String(orderByQuery ?? "created");
    if (!/^(asc|desc|name|created)$/.test(String(segment))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Order-By", segment);
    const data = nodeUtil.format("%s", userInput);
    const titleLeaf = zod.z.string().regex(/^[a-zA-Z0-9 _.%\-]+$/).safeParse(String(data));
    if (!titleLeaf.success) { throw new BadRequestException({error:"invalid"}); }
    const strip = titleLeaf.data;
    fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(strip) + "\n");
    return { created: true };
  }
}
