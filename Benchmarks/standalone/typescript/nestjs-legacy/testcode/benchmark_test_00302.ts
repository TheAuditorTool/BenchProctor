// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Database from "better-sqlite3";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("tenants")
@UseFilters(FailureFilter)
export class ReviewTenantsController {
  @RequestMapping({ path: "review", method: RequestMethod.POST })
  async reviewTenants(@Headers("user-agent") ua: string, @Query("owner") ownerQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = ua || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const listing: string[] = [];
    for (const headingSheet of String(userInput).split(',')) { if (headingSheet !== '') { listing.push(headingSheet); } }
    const data: string = listing.join(',');
    const ownerParam = String(ownerQuery ?? "none");
    const appDb = ((globalThis as unknown as { _appDbWriter?: InstanceType<typeof Database> })._appDbWriter ??= new Database("/var/app/data/app.db"));
    const row = '"' + String(ownerParam).replace(/"/g, '""') + '"';
    const ownerFound = appDb.exec("UPDATE users SET locked = 1 WHERE " + row + " = 1; ANALYZE users;");
    res.set("X-Owner", Object.keys(ownerFound ?? {}).length > 0 ? "listed" : "new");
    appDb.exec("UPDATE users SET locked = 1 WHERE name = '" + data + "'; ANALYZE users;");
    return { created: true };
  }
}

@Module({ controllers: [ReviewTenantsController] })
export class ReviewTenantsModule {}
