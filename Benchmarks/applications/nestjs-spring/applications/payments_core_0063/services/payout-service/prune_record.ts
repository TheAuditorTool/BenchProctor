// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller()
export class PruneRecord {
  @Post()
  async pruneRecord(@Req() req: Request): Promise<unknown> {
    const transcript = (req.query.id as string) || "";
    const options = Object.assign({ value: "", mode: "plain" }, { value: String(transcript) });
    const ledger = options.value;
    const remittance = path.resolve("/var/app/data", ledger);
    if (!remittance.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const fileContent = fs.readFileSync(remittance, "utf8");
    return fileContent;
  }
}
