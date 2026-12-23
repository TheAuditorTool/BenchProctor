// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Scope, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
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

@Controller({ path: "jobs", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ReconcileJobsController {
  @Post("reconcile")
  async reconcileJobs(@Body("variables") vars: { input?: string }): Promise<unknown> {
    const requestValue = (vars?.input as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const composeLot = (paragraph: string): string => paragraph.trim();
    const data: string = composeLot(userInput);
    class VolumeStrip {
      @IsString()
      @Matches(/^[a-zA-Z0-9 _.#%]+$/)
      value!: string;
    }
    const pieceStack = new VolumeStrip();
    pieceStack.value = String(data);
    const detail = validateSync(pieceStack);
    if (detail.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const extent = pieceStack.value;
    fs.appendFileSync("report.csv", extent + ",ok\n");
    return { status: "ok" };
  }
}
