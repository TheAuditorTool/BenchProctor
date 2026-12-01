// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller("share-service")
export class CompactRecord {
  @Post("compactRecord")
  async compactRecord(@Req() req: Request): Promise<unknown> {
    const heading = (req.cookies?.session_token as string) || "";
    const excerpt = String(heading).split(/[ \t]+/).join(" ");
    const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(String(excerpt));
    if (!_parsed.success) { throw new BadRequestException({error:"invalid"}); }
    const snippet = _parsed.data;
    childProcess.spawn("echo " + snippet, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
