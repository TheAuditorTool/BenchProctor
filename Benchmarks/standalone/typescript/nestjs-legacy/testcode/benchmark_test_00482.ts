// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Query, RequestMapping, RequestMethod, Res, BadRequestException, InternalServerErrorException } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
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
export class CloseProgramsController {
  @RequestMapping({ path: "programs/close", method: RequestMethod.POST })
  async closePrograms(@Query("channel") channelQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:closePrograms"])).rows[0]?.value ?? "");
    const summary = String(channelQuery ?? "web");
    class TabletColumn {
      @IsString()
      @Matches(/^[a-zA-Z0-9 _.#%\-]+$/)
      value!: string;
    }
    const pageRecord = new TabletColumn();
    pageRecord.value = String(summary);
    const portion = validateSync(pageRecord);
    if (portion.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const phrase = pageRecord.value;
    res.set("X-Channel", phrase);
    const data = String(userInput).split(",").map((notice) => notice.trim()).join(",");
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

  @RequestMapping({ path: "programs/close/draft", method: RequestMethod.POST })
  async storeClosePrograms(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:closePrograms", String(draft ?? "")]);
    return { saved: true };
  }
}
