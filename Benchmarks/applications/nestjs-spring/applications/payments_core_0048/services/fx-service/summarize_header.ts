// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("fx-service")
export class SummarizeHeader {
  @Post("summarizeHeader")
  async summarizeHeader(@Req() req: Request): Promise<unknown> {
    const tagline = (req.body as string) || "";
    const disbursement = [String(tagline), ""].filter((item) => item.length > 0)[0] ?? "";
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(disbursement)) { throw new ForbiddenException({error:"forbidden"}); }
    const ledger = "/var/app/data/" + disbursement;
    fs.copyFileSync(ledger, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
