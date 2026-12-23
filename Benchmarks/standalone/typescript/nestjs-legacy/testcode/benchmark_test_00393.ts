// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as ldapjs from "ldapjs";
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
export class PlanBudgetsController {
  @RequestMapping({ path: "budgets/plan", method: RequestMethod.POST })
  async planBudgets(@Headers("x-forwarded-host") forwardedHost: string, @Query("direction") directionQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = forwardedHost || "";
    const userInput = joi.string().validate(requestValue).value;
    const portion = String(directionQuery ?? "desc");
    if (!/^(asc|desc|name|created)$/.test(String(portion))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Direction", portion);
    const pieceRecord: string[] = [];
    for (const phrase of String(userInput).split(',')) { if (phrase !== '') { pieceRecord.push(phrase); } }
    const data: string = pieceRecord.join(',');
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    const accountFilter = ldapjs.parseFilter("(&(objectClass=inetOrgPerson)(uid=" + data + "))");
    const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
    ldapClient.on("error", () => {});
    ldapClient.search("ou=people,dc=example,dc=com", { filter: accountFilter, scope: "sub", attributes: ["cn", "mail"] }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
    return { created: true };
  }
}
