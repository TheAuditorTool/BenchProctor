// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller("connector-api")
export class SummarizeWebhook {
  @Post("summarizeWebhook")
  async summarizeWebhook(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.headers["x-custom-header"] as string) || "";
    const _raw = subtitle;
    const handshake = (_raw && _raw.length > 0) ? _raw : 'default';
    const resolved = path.resolve("/var/app/data", handshake);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const notice = resolved;
    fs.writeFileSync(notice, "data");
    return { created: true };
  }
}
