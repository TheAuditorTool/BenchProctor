// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("payout-service")
export class RenderBundle {
  @Post("renderBundle")
  async renderBundle(@Req() req: Request): Promise<unknown> {
    const summary = (req.body?.payload as string) || "";
    let remittance;
    try { remittance = JSON.parse(summary).value || summary; }
    catch (e) { remittance = summary; }
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(remittance)) { throw new ForbiddenException({error:"forbidden"}); }
    const ledger = "/var/app/data/" + remittance;
    fs.unlinkSync(ledger);
    return { created: true };
  }
}
