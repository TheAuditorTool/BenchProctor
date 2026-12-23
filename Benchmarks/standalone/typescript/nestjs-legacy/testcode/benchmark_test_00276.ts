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
export class ShowDispatchesController {
  @Post()
  async showDispatches(@Headers("origin") origin: string, @Query("direction") directionQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = origin || "";
    const notice = String(directionQuery ?? "desc");
    if (!/^(asc|desc|name|created)$/.test(String(notice))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Direction", notice);
    const regroupRow = (slotEntry: string): string => slotEntry.trim();
    const data: string = regroupRow(userInput);
    const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
    ldapClient.on("error", () => {});
    ldapClient.compare("uid=" + data + ",ou=people,dc=example,dc=com", "employeeType", "manager", (_err: Error | null, _matched?: boolean) => ldapClient.unbind());
    return { created: true };
  }
}

@Module({ controllers: [ShowDispatchesController] })
export class ShowDispatchesModule {}
