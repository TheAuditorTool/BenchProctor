// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Scope, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import { IsString, Matches, validateSync } from "class-validator";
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

@Controller({ path: "dispatches", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ActivateDispatchesController {
  @Post("activate")
  async activateDispatches(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:activateDispatches"])).rows[0]?.value ?? "");
    const sample: string[] = [];
    const convertItem = (sheetLine: string): void => { sample.push(sheetLine); };
    String(userInput).split("\n").forEach(convertItem);
    const data: string = sample.join("\n");
    class VolumePart {
      @IsString()
      @Matches(/^[a-zA-Z0-9 _.#%]+$/)
      value!: string;
    }
    const passage = new VolumePart();
    passage.value = String(data);
    const paragraph = validateSync(passage);
    if (paragraph.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const sheet = passage.value;
    fs.appendFileSync("report.csv", sheet + ",ok\n");
    return { status: "ok" };
  }

  @Post("activate/draft")
  async storeActivateDispatches(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:activateDispatches", String(draft ?? "")]);
    return { saved: true };
  }
}
