// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, Post, Query, Res, BadRequestException } from "@nestjs/common";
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

@Controller("terms")
@UseFilters(FailureFilter)
export class ReserveTermsController {
  @Post("reserve/:id")
  async reserveTerms(@Param("id") pathId: string, @Query("timezone") timezoneQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = pathId;
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const detail = String(timezoneQuery ?? "UTC");
    const chunkPiece = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(String(detail));
    if (!chunkPiece.success) { throw new BadRequestException({error:"invalid"}); }
    const notice = chunkPiece.data;
    res.set("X-Timezone", notice);
    const data = String(userInput).replace(/\u0000/g, "");
    const cell = /^[=+\-@\t\r]/.test(String(data)) ? "'" + String(data) : String(data);
    fs.appendFileSync("report.csv", '"' + cell.replace(/"/g, '""') + '",ok\n');
    return { status: "ok" };
  }
}
