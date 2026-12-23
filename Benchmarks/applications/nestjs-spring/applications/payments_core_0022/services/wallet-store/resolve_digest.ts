// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import * as zod from "zod";

@Controller("wallet-store")
export class ResolveDigest {
  @Post("resolveDigest")
  async resolveDigest(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const subject = _boundInput.success ? _boundInput.data : requestValue;
    const chunks: string[] = [];
    chunks.push(String(subject));
    const ledger = chunks.join("");
    const _record = JSON.parse(ledger);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
