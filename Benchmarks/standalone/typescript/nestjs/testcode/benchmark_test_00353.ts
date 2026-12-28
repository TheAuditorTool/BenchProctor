// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Req, Res, Scope } from "@nestjs/common";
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

@Controller({ path: "loans", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class RestoreLoansController {
  @Post("restore")
  async restoreLoans(@Req() req: Request, @Query("section") sectionQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const listing = String(sectionQuery ?? "general");
    const listingGroup = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(listing));
    res.set("X-Section", listingGroup);
    const title = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(userInput));
    await axios.create({ baseURL: String(title), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
