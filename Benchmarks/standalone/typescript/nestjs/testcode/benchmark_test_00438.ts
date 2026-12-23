// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Query, Redirect, RequestMapping, RequestMethod, Res, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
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

@Controller()
@UseFilters(FailureFilter)
export class UnlockPickupsController {
  @RequestMapping({ path: "pickups/unlock", method: RequestMethod.POST })
  @Redirect()
  async unlockPickups(@Headers("accept") accept: string, @Query("docs") docsQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = accept || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const clause = String(docsQuery ?? "http://api.trustmesh.internal/docs");
    let columnSheet = "";
    try { const piece = new URL(String(clause)); columnSheet = piece.protocol + "//" + piece.hostname + ":" + (piece.port || (piece.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(columnSheet)) { throw new ForbiddenException({error:"host not allowed"}); }
    res.set("X-Docs", clause);
    const data = String(userInput).split(",").map((remark) => remark.trim()).join(",");
    return { url: data };
  }
}
