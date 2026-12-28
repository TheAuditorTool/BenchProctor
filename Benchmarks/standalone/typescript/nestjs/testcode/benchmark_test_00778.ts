// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res, Scope, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as libxmljs from "libxmljs";
import * as nodeUtil from "util";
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

@Controller({ path: "collections", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class SuspendCollectionsController {
  @Post("suspend")
  async suspendCollections(@Headers("referer") referer: string, @Query("view") viewQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = referer || "";
    const snapshot = String(viewQuery ?? "list");
    if (!/^[a-zA-Z0-9 _.%~\-]+$/.test(snapshot)) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-View", snapshot);
    const data = nodeUtil.format("%s", userInput);
    const snapshotRow = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
    const subject = snapshotRow.find("//user[name='" + data + "']");
    return { found: subject.length > 0 };
  }
}
