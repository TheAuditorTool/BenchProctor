// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Query, Res, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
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
export class ResumeAllocationsController {
  @Post()
  async resumeAllocations(@Headers("authorization") auth: string, @Query("docs") docsQuery: string, @Res() res: Response): Promise<unknown> {
    const requestValue = auth || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const heading = String(docsQuery ?? "http://api.trustmesh.internal/docs");
    let tileStrip = "";
    try { const part = new URL(String(heading)); tileStrip = part.protocol + "//" + part.hostname + ":" + (part.port || (part.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(tileStrip)) { throw new ForbiddenException({error:"host not allowed"}); }
    res.set("X-Docs", heading);
    const extent: string[] = [];
    extent.push(String(userInput));
    const data = extent.join("");
    return res.redirect(303, String(data));
  }
}

@Module({ controllers: [ResumeAllocationsController] })
export class ResumeAllocationsModule {}
