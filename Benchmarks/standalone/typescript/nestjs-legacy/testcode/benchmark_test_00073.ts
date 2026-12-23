// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res } from "@nestjs/common";
import { Response } from "express";
import * as net from "net";
import * as nodeUtil from "util";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("carriers")
@UseFilters(FailureFilter)
export class ReconcileCarriersController {
  @Post("reconcile")
  async reconcileCarriers(@Headers("origin") origin: string, @Query("chapter") chapterQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = origin || "";
    const userInput = joi.string().validate(requestValue).value;
    const row = String(chapterQuery ?? "intro");
    const snapshotSlip = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(row));
    res.set("X-Chapter", snapshotSlip);
    const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
    net.connect(80, new URL(String(data)).hostname);
    return { created: true };
  }
}
