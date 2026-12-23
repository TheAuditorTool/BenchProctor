// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Redirect, Scope, BadRequestException } from "@nestjs/common";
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

@Controller({ path: "inspections", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class SplitInspectionsController {
  @Post("split")
  @Redirect()
  async splitInspections(@Headers("x-custom-header") hdr: string): Promise<unknown> {
    const requestValue = hdr || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const detail: string[] = [];
    detail.push(String(userInput));
    const data = detail.join("");
    const snapshotTile = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
    const topic = snapshotTile.get(String(data));
    if (topic === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    return { url: topic };
  }
}
