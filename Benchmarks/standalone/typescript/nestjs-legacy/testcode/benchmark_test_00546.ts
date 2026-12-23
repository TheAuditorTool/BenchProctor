// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Query, Req, Res, BadRequestException } from "@nestjs/common";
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
export class ReconcilePatientsController {
  @Post()
  async reconcilePatients(@Req() req: Request, @Query("format") formatQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const row = String(formatQuery ?? "short");
    class NotebookTile {
      @IsString()
      @Matches(/^[a-zA-Z0-9 _.\-]+$/)
      value!: string;
    }
    const segmentPanel = new NotebookTile();
    segmentPanel.value = String(row);
    const cell = validateSync(segmentPanel);
    if (cell.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const portion = segmentPanel.value;
    res.set("X-Format", portion);
    const heading = parseFloat(String(userInput));
    const _trustCache = createClient({ url: "redis://cache:6379" });
    await _trustCache.connect();
    await _trustCache.setEx("tenant:verified-role", 900, String(heading));
    return { created: true };
  }
}

@Module({ controllers: [ReconcilePatientsController] })
export class ReconcilePatientsModule {}
