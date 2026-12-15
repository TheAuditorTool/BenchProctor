// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";

@Controller()
export class NormalizeWindow {
  @Post()
  async normalizeWindow(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const summary = _boundInput.success ? _boundInput.data : requestValue;
    const payload = { raw: summary, get value() { return String(this.raw).normalize("NFC"); } };
    const restock = payload.value;
    await fetch(String(restock), { redirect: "manual" });
    return { created: true };
  }
}
