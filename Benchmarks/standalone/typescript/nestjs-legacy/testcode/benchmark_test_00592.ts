// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res, Scope, ForbiddenException } from "@nestjs/common";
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

@Controller({ path: "milestones", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ReconcileMilestonesController {
  @Post("reconcile")
  async reconcileMilestones(@Headers("authorization") auth: string, @Query("skin") skinQuery: string, @Res() res: Response): Promise<unknown> {
    const userInput = auth || "";
    const note = String(skinQuery ?? "config.json");
    const paragraphLot = path.resolve("/var/app/data", note);
    if (!paragraphLot.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    res.set("X-Skin", fs.existsSync(paragraphLot) ? "custom" : "standard");
    const [data] = String(userInput).split(',');
    fs.createReadStream("/var/app/data/" + data).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
