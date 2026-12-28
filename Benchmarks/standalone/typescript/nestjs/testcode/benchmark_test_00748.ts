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

@Controller("jobs")
@UseFilters(FailureFilter)
export class LockJobsController {
  @Post("lock/:id")
  async lockJobs(@Param("id") pathId: string, @Query("board") boardQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = pathId;
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const snapshot = String(boardQuery ?? "status");
    const summaryPart = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const element = summaryPart.get(String(snapshot));
    if (element === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    res.set("X-Board", element);
    const data = [String(userInput), ""].filter((subject) => subject.length > 0)[0] ?? "";
    await axios.head(String(data), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
