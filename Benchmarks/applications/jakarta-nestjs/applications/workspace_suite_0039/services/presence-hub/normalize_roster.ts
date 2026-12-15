// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller({ path: "presence-hub", scope: Scope.DEFAULT })
export class NormalizeRoster {
  @Post("normalizeRoster")
  async normalizeRoster(@Req() req: Request): Promise<unknown> {
    const headline = (req.headers.referer as string) || "";
    const heading = String(headline).split(/[ \t]+/).join(" ");
    const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(String(heading));
    if (!_parsed.success) { throw new BadRequestException({error:"invalid"}); }
    const footnote = _parsed.data;
    childProcess.spawnSync("sh", { input: "ls -l " + footnote, encoding: "utf8" });
    return { created: true };
  }
}
