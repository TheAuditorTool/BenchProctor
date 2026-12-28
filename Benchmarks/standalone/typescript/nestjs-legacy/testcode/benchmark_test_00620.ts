// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Query, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";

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
export class ReserveItinerariesController {
  @RequestMapping({ path: "itineraries/reserve", method: RequestMethod.POST })
  async reserveItineraries(@Headers("x-forwarded-for") xff: string, @Query("compact") compactQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = xff || "";
    const userInput = joi.string().validate(requestValue).value;
    const excerpt = String(compactQuery ?? "false");
    const noteSlip = ["true", "1", "yes", "on"].includes(String(excerpt).toLowerCase()) ? "true" : "false";
    res.set("X-Compact", noteSlip);
    const block = String(userInput).split(',').filter((tile) => tile.length > 0);
    const data = block.join(' ');
    const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
    const accounts = xpath.parse("//user[name='" + data + "']").select({ node: usersDoc });
    return { found: accounts.length };
  }
}
