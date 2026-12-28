// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, Post, Query, Res, ForbiddenException } from "@nestjs/common";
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

@Controller("lots")
@UseFilters(FailureFilter)
export class RestoreLotsController {
  @Post("restore/:id")
  async restoreLots(@Param("id") pathId: string, @Query("skin") skinQuery: string, @Res() res: Response): Promise<unknown> {
    const requestValue = pathId;
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const portion = String(skinQuery ?? "config.json");
    let phrasePart = "";
    try { phrasePart = fs.realpathSync(path.resolve("/var/app/data", portion)); } catch { throw new ForbiddenException({error:"forbidden"}); }
    if (!phrasePart.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    res.set("X-Skin", fs.existsSync(phrasePart) ? "custom" : "standard");
    let data;
    try { data = JSON.parse(userInput).value || userInput; }
    catch (replyFailure) { data = userInput; }
    let block = "";
    try { block = fs.realpathSync(path.resolve("/var/app/data", data)); } catch { throw new ForbiddenException({error:"forbidden"}); }
    if (!block.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.createReadStream(block).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
