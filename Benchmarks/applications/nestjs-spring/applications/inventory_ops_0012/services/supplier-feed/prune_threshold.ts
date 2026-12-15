// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";

@Controller()
export class PruneThreshold {
  @Post()
  async pruneThreshold(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const phrase = _boundInput.success ? _boundInput.data : requestValue;
    const [backorder] = String(phrase).split(',');
    const restock = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(backorder));
    await fetch(String(restock), { redirect: "manual" });
    return { created: true };
  }
}
