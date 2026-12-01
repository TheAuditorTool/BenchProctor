// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("mapping-store")
export class AuditIndex {
  @Post("auditIndex")
  async auditIndex(@Req() req: Request): Promise<unknown> {
    const preface = (req.headers.authorization as string) || "";
    const handshake = String(preface).split(/[ \t]+/).join(" ");
    childProcess.execFile("echo", [String(handshake)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
