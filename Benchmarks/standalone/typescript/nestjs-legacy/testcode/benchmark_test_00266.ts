// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as ldapjs from "ldapjs";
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

@Controller("jobs")
@UseFilters(FailureFilter)
export class DuplicateJobsController {
  @RequestMapping({ path: "duplicate", method: RequestMethod.POST })
  async duplicateJobs(@Headers("authorization") basicAuth: string, @Query("timezone") timezoneQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = Buffer.from(String(basicAuth || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const panel = String(timezoneQuery ?? "UTC");
    const outlineRow = zod.z.string().regex(/^[a-zA-Z0-9 _.#%\-]+$/).safeParse(String(panel));
    if (!outlineRow.success) { throw new BadRequestException({error:"invalid"}); }
    const stripGroup = outlineRow.data;
    res.set("X-Timezone", stripGroup);
    const data = userInput != null ? userInput : '';
    const clauseColumn = zod.z.string().regex(/^[a-zA-Z0-9 _.#%\-]+$/).safeParse(String(data));
    if (!clauseColumn.success) { throw new BadRequestException({error:"invalid"}); }
    const phraseBatch = clauseColumn.data;
    const accountFilter = ldapjs.parseFilter("(&(objectClass=inetOrgPerson)(uid=" + phraseBatch + "))");
    const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
    ldapClient.on("error", () => {});
    ldapClient.search("ou=people,dc=example,dc=com", { filter: accountFilter, scope: "sub", attributes: ["cn", "mail"] }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
    return { created: true };
  }
}

@Module({ controllers: [DuplicateJobsController] })
export class DuplicateJobsModule {}
