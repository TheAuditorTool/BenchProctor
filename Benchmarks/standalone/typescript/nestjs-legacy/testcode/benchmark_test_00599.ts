// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Query, Res, BadRequestException } from "@nestjs/common";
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

@Controller("rentals")
@UseFilters(FailureFilter)
export class ShowRentalsController {
  @Post("show")
  async showRentals(@Body("variables") vars: { input?: string }, @Query("theme") themeQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = (vars?.input as string) || "";
    const posting = String(themeQuery ?? "light");
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(posting)) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Theme", posting);
    const fragmentRecord = String(userInput);
    let data;
    switch (fragmentRecord.startsWith('{') ? 'json' : 'text') {
      case 'json': data = fragmentRecord.normalize('NFC'); break;
      default: data = fragmentRecord; break;
    }
    const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
    ldapClient.on("error", () => {});
    ldapClient.compare("uid=" + data + ",ou=people,dc=example,dc=com", "employeeType", "manager", (_err: Error | null, _matched?: boolean) => ldapClient.unbind());
    return { created: true };
  }
}
