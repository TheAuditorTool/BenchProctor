// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, Req, RequestMapping, RequestMethod, Res, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as zod from "zod";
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

@Controller("timesheets")
@UseFilters(FailureFilter)
export class TrackTimesheetsController {
  @RequestMapping({ path: "track", method: RequestMethod.POST })
  async trackTimesheets(@Req() req: Request, @Query("docs") docsQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const sheet = String(docsQuery ?? "http://api.trustmesh.internal/docs");
    let sheetRow = "";
    try { const snapshot = new URL(String(sheet)); sheetRow = snapshot.protocol + "//" + snapshot.hostname + ":" + (snapshot.port || (snapshot.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(sheetRow)) { throw new ForbiddenException({error:"host not allowed"}); }
    res.set("X-Docs", sheet);
    const element = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(userInput));
    const subjectGroup = { method: "get", url: String(element), timeout: 5000, maxRedirects: 0 };
    await axios.request(subjectGroup);
    return { created: true };
  }
}

@Module({ controllers: [TrackTimesheetsController] })
export class TrackTimesheetsModule {}
