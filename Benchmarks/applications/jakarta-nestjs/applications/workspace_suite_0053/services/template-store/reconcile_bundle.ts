// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("template-store")
export class ReconcileBundle {
  @Post("reconcileBundle")
  async reconcileBundle(@Req() req: Request): Promise<unknown> {
    const tagline = (req.headers["user-agent"] as string) || "";
    const memo = String(tagline).replace(/\u0000/g, "");
    if (!["ls", "cat", "date", "whoami"].includes(memo)) { throw new ForbiddenException({error:'forbidden'}); }
    const note = memo;
    childProcess.exec("echo " + note, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
