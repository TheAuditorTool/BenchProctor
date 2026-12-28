// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, Post, Query, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import axios from "axios";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("units")
@UseFilters(FailureFilter)
export class ScheduleUnitsController {
  @Post("schedule/:id")
  async scheduleUnits(@Param("id") pathId: string, @Query("board") boardQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = pathId;
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const sheet = String(boardQuery ?? "status");
    const draftStrip = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const sample = draftStrip.get(String(sheet));
    if (sample === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    res.set("X-Board", sample);
    const data = [String(userInput), ""].filter((snapshot) => snapshot.length > 0)[0] ?? "";
    const fieldRow = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const slotBatch = fieldRow.get(String(data));
    if (slotBatch === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.head(String(slotBatch), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
