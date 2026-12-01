// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("dispute-service")
export class MergeReport {
  @Post("mergeReport")
  async mergeReport(@Req() req: Request): Promise<unknown> {
    const note = (req.body.field as string) || "";
    const ledger = String(note).replace(/\u0000/g, "");
    return "<div>" + ledger + "</div>";
  }
}
