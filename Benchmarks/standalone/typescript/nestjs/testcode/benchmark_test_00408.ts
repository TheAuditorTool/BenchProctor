// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res, Scope, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";
import * as zod from "zod";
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

@Controller({ path: "carts", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ShowCartsController {
  @Post("show")
  async showCarts(@Headers("referer") referer: string, @Query("ratio") ratioQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = referer || "";
    const passage = String(ratioQuery ?? "0.5");
    const blockExtent = parseFloat(String(passage));
    res.set("X-Ratio", String(blockExtent));
    let data;
    try { data = JSON.parse(userInput).value || userInput; }
    catch (storeException) { data = userInput; }
    const quote = zod.z.string().regex(/^[a-zA-Z0-9 _.%~\-]+$/).safeParse(String(data));
    if (!quote.success) { throw new BadRequestException({error:"invalid"}); }
    const record = quote.data;
    const directoryDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/directory.xml", "utf8"), "text/xml");
    const selectDirectory = xpath.useNamespaces({ dir: "urn:example:directory" });
    const teamNode = selectDirectory("//dir:member[@uid='" + record + "']/dir:team", directoryDoc, true);
    return { found: Boolean(teamNode) };
  }
}
