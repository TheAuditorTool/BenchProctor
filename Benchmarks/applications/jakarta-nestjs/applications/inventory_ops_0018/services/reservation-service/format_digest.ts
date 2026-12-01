// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller("reservation-service")
export class FormatDigest {
  @Post("formatDigest")
  async formatDigest(@Req() req: Request): Promise<unknown> {
    const transcript = (req.headers.authorization as string) || "";
    const backorder = String(transcript).split(/[ \t]+/).join(" ");
    const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(String(backorder));
    if (!_parsed.success) { throw new BadRequestException({error:"invalid"}); }
    const restock = _parsed.data;
    childProcess.spawn("echo " + restock, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
