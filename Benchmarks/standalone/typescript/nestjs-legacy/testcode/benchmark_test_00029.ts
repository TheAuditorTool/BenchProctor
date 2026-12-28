// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Param, Post, Query, Res, BadRequestException } from "@nestjs/common";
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
export class PublishDepositsController {
  @Post(":id")
  async publishDeposits(@Param("id") pathId: string, @Query("timezone") timezoneQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = pathId;
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const notice = String(timezoneQuery ?? "UTC");
    const stripGroup = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(String(notice));
    if (!stripGroup.success) { throw new BadRequestException({error:"invalid"}); }
    const listing = stripGroup.data;
    res.set("X-Timezone", listing);
    const data = String(userInput).replace(/\u0000/g, "");
    fs.appendFileSync("report.csv", data + ",ok\n");
    return { status: "ok" };
  }
}

@Module({ controllers: [PublishDepositsController] })
export class PublishDepositsModule {}
