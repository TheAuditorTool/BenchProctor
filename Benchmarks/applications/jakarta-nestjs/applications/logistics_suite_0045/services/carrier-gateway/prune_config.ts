// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller("carrier-gateway")
export class PruneConfig {
  @Post("pruneConfig")
  async pruneConfig(@Req() req: Request): Promise<unknown> {
    const preface = (req.query.id as string) || "";
    const parcel = String(preface).split(/[ \t]+/).join(" ");
    const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(String(parcel));
    if (!_parsed.success) { throw new BadRequestException({error:"invalid"}); }
    const consignment = _parsed.data;
    childProcess.spawn("echo " + consignment, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
