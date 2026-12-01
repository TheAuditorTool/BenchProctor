// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller("dispute-service")
export class RenderSummary {
  @Post("renderSummary")
  async renderSummary(@Req() req: Request): Promise<unknown> {
    const note = (req.headers.referer as string) || "";
    let ledger;
    try { ledger = JSON.parse(note).value || note; }
    catch (e) { ledger = note; }
    const disbursement = "/var/app/data/" + path.basename(ledger);
    fs.unlinkSync(disbursement);
    return { created: true };
  }
}
