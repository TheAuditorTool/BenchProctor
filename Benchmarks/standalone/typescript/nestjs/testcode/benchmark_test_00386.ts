// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Query, RequestMapping, RequestMethod, Res, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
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

@Controller()
@UseFilters(FailureFilter)
export class SuspendInspectionsController {
  @RequestMapping({ path: "inspections/suspend", method: RequestMethod.POST })
  async suspendInspections(@Headers("x-custom-header") hdr: string, @Query("skin") skinQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = hdr || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const tile = String(skinQuery ?? "config.json");
    const columnBlock = new Set(["config.json", "index.html", "readme.md"]);
    if (!columnBlock.has(tile)) { throw new ForbiddenException({error:"forbidden"}); }
    const block = "/var/app/data/" + tile;
    res.set("X-Skin", fs.existsSync(block) ? "custom" : "standard");
    const fileContent = fs.readFileSync("/var/app/data/" + userInput, "utf8");
    return fileContent;
  }
}
