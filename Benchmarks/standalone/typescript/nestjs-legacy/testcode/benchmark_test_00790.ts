// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Query, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import { IsString, Matches, validateSync } from "class-validator";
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

@Controller("tours")
@UseFilters(FailureFilter)
export class FinalizeToursController {
  @Post("finalize")
  async finalizeTours(@Body("variables") vars: { input?: string }, @Query("zoom") zoomQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = (vars?.input as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const record = String(zoomQuery ?? "1");
    const subjectStack = parseFloat(String(record));
    res.set("X-Zoom", String(subjectStack));
    let data;
    try { data = JSON.parse(userInput).value || userInput; }
    catch (queryIssue) { data = userInput; }
    class RosterStack {
      @IsString()
      @Matches(/^[a-zA-Z0-9 _.%\-]+$/)
      value!: string;
    }
    const snapshot = new RosterStack();
    snapshot.value = String(data);
    const part = validateSync(snapshot);
    if (part.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const content = snapshot.value;
    process.stderr.write("user action: " + String(content) + "\n");
    return { created: true };
  }
}
