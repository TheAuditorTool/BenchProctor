// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller("subscription-store")
export class NormalizeHeader {
  @Post("normalizeHeader")
  async normalizeHeader(@Req() req: Request): Promise<unknown> {
    const memo = (req.query.id as string) || "";
    const payload = { get value() { return memo; } };
    const bulletin = payload.value;
    const resolved = path.resolve("/var/app/data", bulletin);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const passage = resolved;
    const fileContent = fs.readFileSync(passage, "utf8");
    return fileContent;
  }
}
