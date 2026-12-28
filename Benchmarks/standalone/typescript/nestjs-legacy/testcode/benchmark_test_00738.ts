// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Query, Res } from "@nestjs/common";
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

@Controller("listings")
@UseFilters(FailureFilter)
export class RateListingsController {
  @Post("rate")
  async rateListings(@Body("variables") vars: { input?: string }, @Query("topic") topicQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = (vars?.input as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const card = String(topicQuery ?? "start");
    const extentLine = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(card));
    res.set("X-Topic", extentLine);
    const passage = new Map([["value", String(userInput)]]);
    const data = passage.get("value") ?? "";
    const fragmentStrip = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
    await fetch(String(fragmentStrip), { redirect: "manual" });
    return { created: true };
  }
}
