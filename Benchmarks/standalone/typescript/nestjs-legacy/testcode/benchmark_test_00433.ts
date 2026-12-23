// SPDX-License-Identifier: Apache-2.0
import { Controller, Query, Req, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import { IsString, Matches, validateSync } from "class-validator";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class CancelPickupsController {
  @RequestMapping({ path: "pickups/cancel", method: RequestMethod.POST })
  async cancelPickups(@Req() req: Request, @Query("format") formatQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const snapshot = String(formatQuery ?? "short");
    class JournalItem {
      @IsString()
      @Matches(/^[a-zA-Z0-9 _.\-]+$/)
      value!: string;
    }
    const sheetColumn = new JournalItem();
    sheetColumn.value = String(snapshot);
    const piece = validateSync(sheetColumn);
    if (piece.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const portion = sheetColumn.value;
    res.set("X-Format", portion);
    const _trustCache = createClient({ url: "redis://cache:6379" });
    await _trustCache.connect();
    await _trustCache.setEx("tenant:verified-role", 900, String(userInput));
    return { created: true };
  }
}
