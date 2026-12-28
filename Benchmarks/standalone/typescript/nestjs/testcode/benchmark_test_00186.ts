// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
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

@Controller("payouts")
@UseFilters(FailureFilter)
export class BatchPayoutsController {
  @RequestMapping({ path: "batch", method: RequestMethod.POST })
  async batchPayouts(@Headers("referer") referer: string, @Query("scale") scaleQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = referer || "";
    const slot = String(scaleQuery ?? "1.5");
    const extentPanel = parseFloat(String(slot));
    res.set("X-Scale", String(extentPanel));
    const data = String(userInput).split(",").map((part) => part.trim()).join(",");
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
    const accounts = xpath.parse("//user[name='" + data + "']").select({ node: usersDoc });
    return { found: accounts.length };
  }
}

@Module({ controllers: [BatchPayoutsController] })
export class BatchPayoutsModule {}
