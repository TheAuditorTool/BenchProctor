// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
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

@Controller("carts")
@UseFilters(FailureFilter)
export class RestoreCartsController {
  @RequestMapping({ path: "restore", method: RequestMethod.POST })
  async restoreCarts(@Headers("authorization") auth: string, @Query("timezone") timezoneQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = auth || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const record = String(timezoneQuery ?? "UTC");
    const noticeStack = zod.z.string().regex(/^[a-zA-Z0-9 _.%~\-]+$/).safeParse(String(record));
    if (!noticeStack.success) { throw new BadRequestException({error:"invalid"}); }
    const clause = noticeStack.data;
    res.set("X-Timezone", clause);
    const data = [String(userInput), ""].filter((piece) => piece.length > 0)[0] ?? "";
    const entry = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
    const accounts = xpath.select("//user[name='" + data + "']", entry);
    return { found: Array.isArray(accounts) ? accounts.length : 0 };
  }
}

@Module({ controllers: [RestoreCartsController] })
export class RestoreCartsModule {}
