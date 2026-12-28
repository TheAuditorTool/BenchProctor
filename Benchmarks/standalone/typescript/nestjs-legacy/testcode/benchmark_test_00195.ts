// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Query, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as ldapjs from "ldapjs";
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
export class SuspendToursController {
  @Post()
  async suspendTours(@Headers("origin") origin: string, @Query("direction") directionQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = origin || "";
    const element = String(directionQuery ?? "desc");
    if (!/^(asc|desc|name|created)$/.test(String(element))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Direction", element);
    const noticeStrip: string[] = [];
    for (const posting of String(userInput).split(',')) { if (posting !== '') { noticeStrip.push(posting); } }
    const data: string = noticeStrip.join(',');
    const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
    ldapClient.on("error", () => {});
    ldapClient.search("ou=people,dc=example,dc=com", { filter: "(uid=" + data + ")", scope: "sub" }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
    return { created: true };
  }
}

@Module({ controllers: [SuspendToursController] })
export class SuspendToursModule {}
