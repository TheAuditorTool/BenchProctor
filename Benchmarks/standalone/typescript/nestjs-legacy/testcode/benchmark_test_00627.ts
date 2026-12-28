// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Query, Res } from "@nestjs/common";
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

@Controller("rewards")
@UseFilters(FailureFilter)
export class TallyRewardsController {
  @Post("tally")
  async tallyRewards(@Body("variables") vars: { input?: string }, @Query("zoom") zoomQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = (vars?.input as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const segment = String(zoomQuery ?? "1");
    const sentenceSheet = parseFloat(String(segment));
    res.set("X-Zoom", String(sentenceSheet));
    let data;
    try { data = JSON.parse(userInput).value || userInput; }
    catch (serviceCause) { data = userInput; }
    process.stderr.write("user action: " + String(data) + "\n");
    return { created: true };
  }
}
