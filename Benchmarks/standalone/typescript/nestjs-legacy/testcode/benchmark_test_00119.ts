// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res, Scope, BadRequestException, InternalServerErrorException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as ldapjs from "ldapjs";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "portfolios", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class DetailPortfoliosController {
  @Post("detail")
  async detailPortfolios(@Headers("user-agent") ua: string, @Query("timezone") timezoneQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = ua || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const quote = String(timezoneQuery ?? "UTC");
    const excerptSheet = zod.z.string().regex(/^[a-zA-Z0-9 _.#%\-]+$/).safeParse(String(quote));
    if (!excerptSheet.success) { throw new BadRequestException({error:"invalid"}); }
    const posting = excerptSheet.data;
    res.set("X-Timezone", posting);
    const data = [String(userInput), ""].filter((noticeSheet) => noticeSheet.length > 0)[0] ?? "";
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    const serviceDn = process.env.LDAP_BIND_DN;
    const bindSecret = "/run/secrets/ldap_bind_password";
    const servicePassword = fs.existsSync(bindSecret) ? fs.readFileSync(bindSecret, "utf8") : "";
    if (!serviceDn || !servicePassword) { throw new InternalServerErrorException({ error: "directory service account is not configured" }); }
    const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
    ldapClient.on("error", () => {});
    const bound = await new Promise<boolean>((resolve) => ldapClient.bind(serviceDn, servicePassword, (err: Error | null) => resolve(!err)));
    if (!bound) { ldapClient.unbind(); throw new InternalServerErrorException({ error: "directory bind failed" }); }
    const updated = await new Promise<boolean>((resolve) => {
      ldapClient.modify("uid=" + data + ",ou=people,dc=example,dc=com", { operation: "replace", modification: { employeeType: "suspended" } }, (err: Error | null) => { ldapClient.unbind(); resolve(!err); });
    });
    return { updated };
  }
}
