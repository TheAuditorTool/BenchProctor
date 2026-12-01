// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("retention-service")
export class AuditIndex {
  @Post("auditIndex")
  async auditIndex(@Req() req: Request): Promise<unknown> {
    const caption = (req.cookies?.session_token as string) || "";
    const gauge = Buffer.from(caption, "base64").toString();
    if (!/^(asc|desc|name|created)$/.test(String(gauge))) { throw new BadRequestException({error:"invalid"}); }
    const cohort = gauge;
    childProcess.spawn("echo " + cohort, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
