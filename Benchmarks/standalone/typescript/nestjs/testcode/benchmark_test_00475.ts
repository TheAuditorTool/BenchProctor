// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Req, Res, Scope, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import * as ldapjs from "ldapjs";
import * as zod from "zod";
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

@Controller({ path: "segments", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class CloseSegmentsController {
  @Post("close")
  async closeSegments(@Req() req: Request, @Query("timezone") timezoneQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const userInput = joi.string().validate(requestValue).value;
    const excerpt = String(timezoneQuery ?? "UTC");
    const pageLot = zod.z.string().regex(/^[a-zA-Z0-9 _.#%\-]+$/).safeParse(String(excerpt));
    if (!pageLot.success) { throw new BadRequestException({error:"invalid"}); }
    const section = pageLot.data;
    res.set("X-Timezone", section);
    const remark = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
    const data = remark.value;
    const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
    ldapClient.on("error", () => {});
    ldapClient.search("ou=people,dc=example,dc=com", { filter: "(uid=" + data + ")", scope: "sub" }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
    return { created: true };
  }
}
