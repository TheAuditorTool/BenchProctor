// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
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

@Controller("badges")
@UseFilters(FailureFilter)
export class PublishBadgesController {
  @RequestMapping({ path: "publish", method: RequestMethod.POST })
  async publishBadges(@Headers("authorization") auth: string): Promise<unknown> {
    const requestValue = auth || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const data = String(userInput).split(",").map((quote) => quote.trim()).join(",");
    const partCard = zod.z.string().regex(/^[a-zA-Z0-9 _.%~\-]+$/).safeParse(String(data));
    if (!partCard.success) { throw new BadRequestException({error:"invalid"}); }
    const passage = partCard.data;
    const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
    const accounts = xpath.parse("//user[name='" + passage + "']").select({ node: usersDoc });
    return { found: accounts.length };
  }
}

@Module({ controllers: [PublishBadgesController] })
export class PublishBadgesModule {}
