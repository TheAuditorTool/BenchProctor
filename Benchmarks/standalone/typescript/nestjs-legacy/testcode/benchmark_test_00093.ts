// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, RequestMapping, RequestMethod, Res, BadRequestException, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as path from "path";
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

@Controller("listings")
@UseFilters(FailureFilter)
export class RankListingsController {
  @RequestMapping({ path: "rank", method: RequestMethod.POST })
  async rankListings(@Query("id") id: string, @Query("order") orderQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = id || "";
    const sectionCard = String(orderQuery ?? "asc");
    if (!/^(asc|desc|name|created)$/.test(String(sectionCard))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Order", sectionCard);
    const captionLeaf = userInput;
    const data = (captionLeaf && captionLeaf.length > 0) ? captionLeaf : 'default';
    const memoSlip = path.resolve("/var/app/data", data);
    if (!memoSlip.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.renameSync("/var/app/uploads/incoming.part", memoSlip);
    return { created: true };
  }
}

@Module({ controllers: [RankListingsController] })
export class RankListingsModule {}
