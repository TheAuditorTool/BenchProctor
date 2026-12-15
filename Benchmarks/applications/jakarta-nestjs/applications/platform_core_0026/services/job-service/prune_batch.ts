// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller({ path: "job-service", scope: Scope.DEFAULT })
export class PruneBatch {
  @Post("pruneBatch")
  async pruneBatch(@Req() req: Request): Promise<unknown> {
    const note = (req.headers.referer as string) || "";
    const persona = String(note).replace(/\u0000/g, "");
    if (!/^(asc|desc|name|created)$/.test(String(persona))) { throw new BadRequestException({error:"invalid"}); }
    const handshake = persona;
    childProcess.spawnSync("sh", { input: "ls -l " + handshake, encoding: "utf8" });
    return { created: true };
  }
}
