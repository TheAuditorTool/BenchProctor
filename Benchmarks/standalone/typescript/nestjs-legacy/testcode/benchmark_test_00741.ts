// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, RequestMapping, RequestMethod, Res, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import axios from "axios";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("contacts")
@UseFilters(FailureFilter)
export class UnlockContactsController {
  @RequestMapping({ path: "unlock", method: RequestMethod.POST })
  async unlockContacts(@Headers("x-forwarded-host") forwardedHost: string, @Query("help") helpQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = forwardedHost || "";
    const entry = String(helpQuery ?? "http://api.trustmesh.internal/help");
    let portionLot = "";
    try { const row = new URL(String(entry)); portionLot = row.protocol + "//" + row.hostname + ":" + (row.port || (row.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(portionLot)) { throw new ForbiddenException({error:"host not allowed"}); }
    res.set("X-Help", entry);
    const data = String(userInput).replace(/\u0000/g, "");
    await axios.post(String(data), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}

@Module({ controllers: [UnlockContactsController] })
export class UnlockContactsModule {}
