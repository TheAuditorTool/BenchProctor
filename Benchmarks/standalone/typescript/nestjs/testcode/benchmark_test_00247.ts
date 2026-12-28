// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, Post, Query, Res, Scope, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";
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

@Controller({ path: "coupons", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class FinalizeCouponsController {
  @Post("finalize/:id")
  async finalizeCoupons(@Param("id") pathId: string, @Query("sort") sortQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = pathId;
    const phraseStrip = String(sortQuery ?? "name");
    if (!/^(asc|desc|name|created)$/.test(String(phraseStrip))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Sort", phraseStrip);
    const textStack: string[] = [];
    textStack.push(String(userInput));
    const data = textStack.join("");
    const excerptColumn = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
    const directoryDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/directory.xml", "utf8"), "text/xml");
    const selectDirectory = xpath.useNamespaces({ dir: "urn:example:directory" });
    const teamNode = selectDirectory("//dir:member[@uid='" + excerptColumn + "']/dir:team", directoryDoc, true);
    return { found: Boolean(teamNode) };
  }
}
