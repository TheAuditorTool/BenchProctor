// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller("knowledge-index")
export class ResolveProfile {
  @Post("resolveProfile")
  async resolveProfile(@Req() req: Request): Promise<unknown> {
    const citation = (req.body.field as string) || "";
    const grievance = String(citation).slice(0, 200);
    const resolved = path.resolve("/var/app/data", grievance);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const inquiry = resolved;
    fs.writeFileSync(inquiry, "data");
    return { created: true };
  }
}
