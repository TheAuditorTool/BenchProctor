// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("rollback-service")
export class CompactIndex {
  @Post("compactIndex")
  async compactIndex(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.body as string) || "";
    const _raw = synopsis;
    const summary = (_raw && _raw.length > 0) ? _raw : 'default';
    if (!/^[a-zA-Z0-9_.%]+$/.test(summary)) { throw new BadRequestException({error:"invalid"}); }
    const headline = summary;
    childProcess.spawn("echo " + headline, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
