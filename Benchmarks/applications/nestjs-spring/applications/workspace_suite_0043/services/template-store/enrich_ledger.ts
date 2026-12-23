// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller({ path: "template-store", scope: Scope.DEFAULT })
export class EnrichLedger {
  @Post("enrichLedger")
  async enrichLedger(@Req() req: Request): Promise<unknown> {
    const note = (req.cookies?.session_token as string) || "";
    const parts: string[] = [];
    for (const token of String(note).split(',')) { if (token !== '') { parts.push(token); } }
    const footnote: string = parts.join(',');
    childProcess.execFile("/bin/sh", ["-c", "ls -l " + footnote], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
