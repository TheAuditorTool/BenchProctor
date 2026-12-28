// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Param, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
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

@Controller("visits")
@UseFilters(FailureFilter)
export class CloseVisitsController {
  @RequestMapping({ path: "close/:id", method: RequestMethod.POST })
  async closeVisits(@Param("id") pathId: string, @Query("orderBy") orderByQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = pathId;
    const excerpt = String(orderByQuery ?? "created");
    if (!/^(asc|desc|name|created)$/.test(String(excerpt))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Order-By", excerpt);
    const data = String(userInput).replace(/\u0000/g, "");
    const partStack = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
    const directoryDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/directory.xml", "utf8"), "text/xml");
    const selectDirectory = xpath.useNamespaces({ dir: "urn:example:directory" });
    const teamNode = selectDirectory("//dir:member[@uid='" + partStack + "']/dir:team", directoryDoc, true);
    return { found: Boolean(teamNode) };
  }
}

@Module({ controllers: [CloseVisitsController] })
export class CloseVisitsModule {}
