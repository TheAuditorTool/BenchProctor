// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller("artifact-store")
export class LoadHeader {
  @Post("loadHeader")
  async loadHeader(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.headers["x-forwarded-for"] as string) || "";
    const _raw = synopsis;
    const summary = (_raw && _raw.length > 0) ? _raw : 'default';
    const resolved = path.resolve("/var/app/data", summary);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const headline = resolved;
    fs.unlinkSync(headline);
    return { created: true };
  }
}
