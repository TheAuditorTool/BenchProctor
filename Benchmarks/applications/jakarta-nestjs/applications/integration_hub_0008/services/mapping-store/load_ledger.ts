// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller("mapping-store")
export class LoadLedger {
  @Post("loadLedger")
  async loadLedger(@Req() req: Request): Promise<unknown> {
    const preface = (req.query.id as string) || "";
    const formData = Object.freeze({ payload: preface });
    const handshake = formData.payload;
    const resolved = path.resolve("/var/app/data", handshake);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const paragraph = resolved;
    fs.writeFileSync(paragraph, "data");
    return { created: true };
  }
}
