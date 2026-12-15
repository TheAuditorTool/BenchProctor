// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";

@Controller()
export class CollectWindow {
  @Post()
  async collectWindow(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.item?.value as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const note = _boundInput.success ? _boundInput.data : requestValue;
    const parts: string[] = [];
    for (const token of String(note).split(',')) { if (token !== '') { parts.push(token); } }
    const handshake: string = parts.join(',');
    await fetch(String(handshake), { redirect: "manual" });
    return { created: true };
  }
}
