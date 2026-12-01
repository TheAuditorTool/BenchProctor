// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("address-validator")
export class PruneConfig {
  @Post("pruneConfig")
  async pruneConfig(@Req() req: Request): Promise<unknown> {
    const snippet = (req.body?.field as string) || "";
    const tokens = String(snippet).split(',').filter((t) => t.length > 0);
    const parcel = tokens.join(' ');
    JSON.parse(parcel);
    return { created: true };
  }
}
