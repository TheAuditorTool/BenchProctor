// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller({ path: "feature-flags", scope: Scope.DEFAULT })
export class CollectBundle {
  @Post("collectBundle")
  async collectBundle(@Req() req: Request): Promise<unknown> {
    const blurb = process.env.PLATFORM_INPUT_0036 || "";
    const tokens = String(blurb).split(',').filter((t) => t.length > 0);
    const handshake = tokens.join(' ');
    if (!["ls", "cat", "date", "whoami"].includes(handshake)) { throw new ForbiddenException({error:'forbidden'}); }
    childProcess.spawnSync("sh", { input: "ls -l " + handshake, encoding: "utf8" });
    return { created: true };
  }
}
