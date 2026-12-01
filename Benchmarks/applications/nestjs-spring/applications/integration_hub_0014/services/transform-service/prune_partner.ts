// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller("transform-service")
export class PrunePartner {
  @Post("prunePartner")
  async prunePartner(@Req() req: Request): Promise<unknown> {
    const excerpt = (req.body as string) || "";
    const handshake = String(excerpt).split(/[ \t]+/).join(" ");
    const resolved = path.resolve("/var/app/data", handshake);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const wording = resolved;
    fs.writeFileSync(wording, "data");
    return { created: true };
  }
}
