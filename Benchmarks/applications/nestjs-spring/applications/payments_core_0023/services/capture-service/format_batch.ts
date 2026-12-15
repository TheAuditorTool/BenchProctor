// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";
import Ajv from "ajv";

@Controller()
export class FormatBatch {
  @Post()
  async formatBatch(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const headline = _requestDoc.value;
    const disbursement = String(headline).replace(/\u0000/g, "");
    const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(String(disbursement));
    if (!_parsed.success) { throw new BadRequestException({error:"invalid"}); }
    const ledger = _parsed.data;
    childProcess.spawnSync("sh", { input: "ls -l " + ledger, encoding: "utf8" });
    return { created: true };
  }
}
