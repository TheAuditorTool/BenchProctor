// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller("model-scorer")
export class ArchiveLedger {
  @Post("archiveLedger")
  async archiveLedger(@Req() req: Request): Promise<unknown> {
    const memo = (req.body as string) || "";
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(memo).split("\n").forEach(collect);
    const verdict: string = lines.join("\n");
    let grievance = "";
    try { grievance = fs.realpathSync(path.resolve("/var/app/data", verdict)); } catch { throw new ForbiddenException({error:"forbidden"}); }
    if (!grievance.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.copyFileSync(grievance, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
