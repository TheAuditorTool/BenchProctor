// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope, BadRequestException } from "@nestjs/common";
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

@Controller({ path: "bids", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class SettleBidsController {
  @Post("settle")
  async settleBids(@Headers("referer") referer: string): Promise<unknown> {
    const userInput = referer || "";
    const section = String(userInput);
    const recordEntry = Object.freeze({ payload: section, size: Buffer.byteLength(section) });
    if (recordEntry.size > 1048576) { throw new RangeError("payload too large"); }
    const data = recordEntry.payload;
    const sectionLine = zod.z.string().regex(/^[a-zA-Z0-9 _.%~\-]+$/).safeParse(String(data));
    if (!sectionLine.success) { throw new BadRequestException({error:"invalid"}); }
    const captionBlock = sectionLine.data;
    const directoryDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/directory.xml", "utf8"), "text/xml");
    const selectDirectory = xpath.useNamespaces({ dir: "urn:example:directory" });
    const teamNode = selectDirectory("//dir:member[@uid='" + captionBlock + "']/dir:team", directoryDoc, true);
    return { found: Boolean(teamNode) };
  }
}
