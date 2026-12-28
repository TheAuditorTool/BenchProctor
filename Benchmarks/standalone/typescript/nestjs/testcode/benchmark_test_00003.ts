// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Scope, BadRequestException } from "@nestjs/common";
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

@Controller({ path: "reservations", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class UnlockReservationsController {
  @Post("unlock")
  async unlockReservations(@Body("item") item: { value?: string }): Promise<unknown> {
    const requestValue = item?.value || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
    if (!/^[a-zA-Z0-9 _.%~\-]+/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
    const userNode = xpath.select1("//user[name='" + data + "']", usersDoc);
    return { found: Boolean(userNode) };
  }
}
