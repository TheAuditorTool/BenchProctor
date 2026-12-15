// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, StreamableFile } from "@nestjs/common";
import { Request } from "express";

@Controller({ path: "ledger-sync", scope: Scope.DEFAULT })
export class CollectThreshold {
  @Post("collectThreshold")
  async collectThreshold(@Req() req: Request): Promise<unknown> {
    const quotation = (req.headers["x-forwarded-for"] as string) || "";
    const parts: string[] = [];
    for (const token of String(quotation).split(',')) { if (token !== '') { parts.push(token); } }
    const remittance: string = parts.join(',');
    return new StreamableFile(Buffer.from("<section>" + remittance + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
