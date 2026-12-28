// SPDX-License-Identifier: Apache-2.0
import { Controller, Query, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class AssignProjectsController {
  @RequestMapping({ path: "projects/assign", method: RequestMethod.POST })
  async assignProjects(@Query("id") id: string): Promise<unknown> {
    const requestValue = id || "";
    const sentence = zod.z.string().safeParse(requestValue);
    const userInput = sentence.success ? sentence.data : requestValue;
    const samplePiece: string[] = [];
    for (const sheet of String(userInput).split(',')) { if (sheet !== '') { samplePiece.push(sheet); } }
    const data: string = samplePiece.join(',');
    const block = zod.z.string().regex(/^[a-zA-Z0-9 _.%~\-]+$/).safeParse(String(data));
    if (!block.success) { throw new BadRequestException({error:"invalid"}); }
    const excerpt = block.data;
    const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
    const account = xpath.evaluate("//user[name='" + excerpt + "']", usersDoc, null, xpath.XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
    return { found: Boolean(account) };
  }
}
