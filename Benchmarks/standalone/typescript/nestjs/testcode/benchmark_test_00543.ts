// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Req, Res, Scope, ForbiddenException } from "@nestjs/common";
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

@Controller({ path: "assets", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class BatchAssetsController {
  @Post("batch")
  async batchAssets(@Req() req: Request, @Query("docs") docsQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const element = String(docsQuery ?? "http://api.trustmesh.internal/docs");
    let columnBatch = "";
    try { const listing = new URL(String(element)); columnBatch = listing.protocol + "//" + listing.hostname + ":" + (listing.port || (listing.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(columnBatch)) { throw new ForbiddenException({error:"host not allowed"}); }
    res.set("X-Docs", element);
    const title = { method: "get", url: String(userInput), timeout: 5000, maxRedirects: 0 };
    await axios.request(title);
    return { created: true };
  }
}
