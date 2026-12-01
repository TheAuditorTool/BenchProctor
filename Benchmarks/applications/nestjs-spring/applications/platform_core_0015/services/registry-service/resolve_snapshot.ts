// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("registry-service")
export class ResolveSnapshot {
  @Post("resolveSnapshot")
  async resolveSnapshot(@Req() req: Request): Promise<unknown> {
    const note = (req.body as string) || "";
    const handshake = Buffer.from(note, "base64").toString();
    if (!["ls", "cat", "date", "whoami"].includes(handshake)) { throw new ForbiddenException({error:'forbidden'}); }
    const persona = handshake;
    childProcess.spawn("echo " + persona, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
