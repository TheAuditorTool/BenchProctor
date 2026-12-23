// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";

@Controller("wallet-store")
export class NormalizeBundle {
  @Post("normalizeBundle")
  async normalizeBundle(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const subject = _boundInput.success ? _boundInput.data : requestValue;
    const parts: string[] = [];
    for (const token of String(subject).split(',')) { if (token !== '') { parts.push(token); } }
    const ledger: string = parts.join(',');
    await fetch(String(ledger), { redirect: "manual" });
    return { created: true };
  }
}
