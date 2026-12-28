// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller("payment-gateway")
export class ArchiveProfile {
  @Post("archiveProfile")
  async archiveProfile(@Req() req: Request): Promise<unknown> {
    const citation = (req.cookies?.session_token as string) || "";
    const dunning = `${citation}`;
    const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(String(dunning));
    if (!_parsed.success) { throw new BadRequestException({error:"invalid"}); }
    const remittance = _parsed.data;
    childProcess.spawnSync("sh", { input: "ls -l " + remittance, encoding: "utf8" });
    return { created: true };
  }
}
