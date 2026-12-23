// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Res, Scope, ForbiddenException } from "@nestjs/common";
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

@Controller({ path: "ratings", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class PauseRatingsController {
  @Post("pause")
  async pauseRatings(@Headers("accept") accept: string, @Res() res: Response): Promise<unknown> {
    const userInput = accept || "";
    const presentPanel = (note: string): string => note.trim();
    const data: string = presentPanel(userInput);
    const columnRow = path.resolve("/var/app/data", data);
    if (!columnRow.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.createReadStream(columnRow).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
