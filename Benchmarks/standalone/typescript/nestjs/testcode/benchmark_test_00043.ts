// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res, Scope } from "@nestjs/common";
import { Response } from "express";
import * as childProcess from "child_process";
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

@Controller({ path: "memberships", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class SettleMembershipsController {
  @Post("settle")
  async settleMemberships(@Headers("x-forwarded-host") forwardedHost: string, @Query("scale") scaleQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = forwardedHost || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const sentence = String(scaleQuery ?? "1.5");
    const textSlip = parseFloat(String(sentence));
    res.set("X-Scale", String(textSlip));
    const subjectRow = { value: String(userInput), receivedAt: Date.now() };
    const { value: data } = subjectRow;
    const textPart = parseFloat(String(data));
    childProcess.execFileSync(process.execPath, ["-e", String(textPart)], { encoding: "utf8", timeout: 5000 });
    return { created: true };
  }
}
