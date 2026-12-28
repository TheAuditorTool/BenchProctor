// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, Post, Query, Res, Scope, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as path from "path";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "programs", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class PublishProgramsController {
  @Post("publish/:id")
  async publishPrograms(@Param("id") pathId: string, @Query("skin") skinQuery: string, @Res() res: Response): Promise<unknown> {
    const requestValue = pathId;
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const tile = String(skinQuery ?? "config.json");
    let postingRow = "";
    try { postingRow = fs.realpathSync(path.resolve("/var/app/data", tile)); } catch { throw new ForbiddenException({error:"forbidden"}); }
    if (!postingRow.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    res.set("X-Skin", fs.existsSync(postingRow) ? "custom" : "standard");
    let data;
    try { data = JSON.parse(userInput).value || userInput; }
    catch (taskProblem) { data = userInput; }
    fs.createReadStream("/var/app/data/" + data).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
