// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import * as zod from "zod";

@Controller("fx-service")
export class SummarizeRecord {
  @Post("summarizeRecord")
  async summarizeRecord(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const tagline = _boundInput.success ? _boundInput.data : requestValue;
    const disbursement = nodeUtil.format("%s", tagline);
    await fetch(String(disbursement), { redirect: "manual" });
    return { created: true };
  }
}
