// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res, Scope, ForbiddenException } from "@nestjs/common";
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

@Controller({ path: "collections", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class AssignCollectionsController {
  @Post("assign")
  async assignCollections(@Headers("x-custom-header") hdr: string, @Query("skin") skinQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = hdr || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const portion = String(skinQuery ?? "config.json");
    const snapshotGroup = new Set(["config.json", "index.html", "readme.md"]);
    if (!snapshotGroup.has(portion)) { throw new ForbiddenException({error:"forbidden"}); }
    const panel = "/var/app/data/" + portion;
    res.set("X-Skin", fs.existsSync(panel) ? "custom" : "standard");
    const checkedPath = "/var/app/data/" + path.basename(userInput);
    const fileContent = fs.readFileSync(checkedPath, "utf8");
    return fileContent;
  }
}
