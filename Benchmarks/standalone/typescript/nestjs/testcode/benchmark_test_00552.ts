// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, RequestMapping, RequestMethod, Res } from "@nestjs/common";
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

@Controller("guests")
@UseFilters(FailureFilter)
export class PublishGuestsController {
  @RequestMapping({ path: "publish", method: RequestMethod.POST })
  async publishGuests(@Headers("referer") referer: string, @Query("scale") scaleQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = referer || "";
    const subject = String(scaleQuery ?? "1.5");
    const pieceLot = parseFloat(String(subject));
    res.set("X-Scale", String(pieceLot));
    const data = String(userInput).split(",").map((part) => part.trim()).join(",");
    const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
    const accounts = xpath.parse("//user[name='" + data + "']").select({ node: usersDoc });
    return { found: accounts.length };
  }
}

@Module({ controllers: [PublishGuestsController] })
export class PublishGuestsModule {}
