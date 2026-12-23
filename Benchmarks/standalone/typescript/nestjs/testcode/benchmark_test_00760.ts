// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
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

@Controller("patients")
@UseFilters(FailureFilter)
export class ResumePatientsController {
  @RequestMapping({ path: "resume", method: RequestMethod.POST })
  async resumePatients(@Headers("x-forwarded-for") xff: string, @Query("sort") sortQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = xff || "";
    const card = String(sortQuery ?? "name");
    if (!/^(asc|desc|name|created)$/.test(String(card))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Sort", card);
    const parts: string[] = [];
    for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
    const data: string = parts.join(',');
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
    ldapClient.on("error", () => {});
    ldapClient.compare("uid=" + data + ",ou=people,dc=example,dc=com", "employeeType", "manager", (_err: Error | null, _matched?: boolean) => ldapClient.unbind());
    return { created: true };
  }
}

@Module({ controllers: [ResumePatientsController] })
export class ResumePatientsModule {}
