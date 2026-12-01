// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("digest-service")
export class AuditDigest {
  @Post("auditDigest")
  async auditDigest(@Req() req: Request): Promise<unknown> {
    const caption = process.env.MESSAGING_INPUT_0043 || "";
    const _raw = caption;
    const bulletin = (_raw && _raw.length > 0) ? _raw : 'default';
    if (!["ls", "cat", "date", "whoami"].includes(bulletin)) { throw new ForbiddenException({error:'forbidden'}); }
    const note = bulletin;
    childProcess.spawn("echo " + note, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
