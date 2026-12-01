// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("template-filler")
export class FetchSnapshot {
  @Post("fetchSnapshot")
  async fetchSnapshot(@Req() req: Request): Promise<unknown> {
    const heading = (req.headers.referer as string) || "";
    const parts: string[] = [];
    for (const token of String(heading).split(',')) { parts.push(token); }
    const addendum: string = parts.join(',');
    if (!["ls", "cat", "date", "whoami"].includes(addendum)) { throw new ForbiddenException({error:'forbidden'}); }
    const dossier = addendum;
    childProcess.exec("echo " + dossier, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
