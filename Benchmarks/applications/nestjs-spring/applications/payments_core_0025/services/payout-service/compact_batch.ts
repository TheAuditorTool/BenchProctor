// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

@Controller({ path: "payout-service", scope: Scope.DEFAULT })
export class CompactBatch {
  @Post("compactBatch")
  async compactBatch(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const headline = _requestDoc.value;
    const transform = (v: string): string => v.trim();
    const ledger: string = transform(headline);
    if (!/^[a-zA-Z0-9_.%]+$/.test(ledger)) { throw new BadRequestException({error:"invalid"}); }
    childProcess.exec("echo " + ledger, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
