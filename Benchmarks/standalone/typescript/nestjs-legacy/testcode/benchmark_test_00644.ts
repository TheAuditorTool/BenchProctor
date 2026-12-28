// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as ldapjs from "ldapjs";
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
export class LockPlansController {
  @RequestMapping({ path: "plans/lock", method: RequestMethod.POST })
  async lockPlans(@Headers("origin") origin: string, @Query("direction") directionQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = origin || "";
    const quote = String(directionQuery ?? "desc");
    if (!/^(asc|desc|name|created)$/.test(String(quote))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Direction", quote);
    const headingRecord: string[] = [];
    for (const posting of String(userInput).split(',')) { if (posting !== '') { headingRecord.push(posting); } }
    const data: string = headingRecord.join(',');
    class BookletField {
      @IsString()
      @Matches(/^[a-zA-Z0-9 _.#%\-]+$/)
      value!: string;
    }
    const remarkStrip = new BookletField();
    remarkStrip.value = String(data);
    const quotePage = validateSync(remarkStrip);
    if (quotePage.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const topicGroup = remarkStrip.value;
    const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
    ldapClient.on("error", () => {});
    ldapClient.search("ou=people,dc=example,dc=com", { filter: "(uid=" + topicGroup + ")", scope: "sub" }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
    return { created: true };
  }
}
