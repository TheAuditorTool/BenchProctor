// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";
import { IsString, Matches, validateSync } from "class-validator";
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
export class RestoreCategoriesController {
  @RequestMapping({ path: "categories/restore", method: RequestMethod.POST })
  async restoreCategories(@Headers("accept") accept: string): Promise<unknown> {
    const userInput = accept || "";
    class RosterItem {
      @IsString()
      @Matches(/^[a-zA-Z0-9 _.%~\-]+$/)
      value!: string;
    }
    const quote = new RosterItem();
    quote.value = String(userInput);
    const panelBlock = validateSync(quote);
    if (panelBlock.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const block = quote.value;
    const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
    const accounts = xpath.parse("//user[name='" + block + "']").select({ node: usersDoc });
    return { found: accounts.length };
  }
}
