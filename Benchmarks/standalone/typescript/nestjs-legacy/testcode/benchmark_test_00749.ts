// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res, Scope, ForbiddenException } from "@nestjs/common";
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

@Controller({ path: "transfers", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class RestoreTransfersController {
  @Post("restore")
  async restoreTransfers(@Headers("user-agent") ua: string, @Query("layout") layoutQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = ua || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const sheetTile = String(layoutQuery ?? "index.html");
    const passage = new Set(["config.json", "index.html", "readme.md"]);
    if (!passage.has(sheetTile)) { throw new ForbiddenException({error:"forbidden"}); }
    const fragment = "/var/app/data/" + sheetTile;
    res.set("X-Layout", fs.existsSync(fragment) ? "custom" : "standard");
    const data = [String(userInput), ""].filter((outline) => outline.length > 0)[0] ?? "";
    fs.unlinkSync("/var/app/data/" + data);
    return { created: true };
  }
}
