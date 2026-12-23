// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller()
export class PruneDigest {
  @Post()
  async pruneDigest(@Req() req: Request): Promise<unknown> {
    const paragraph = process.env.RISK_INPUT_0034 || "";
    const parts: string[] = [];
    for (const token of String(paragraph).split(',')) { if (token !== '') { parts.push(token); } }
    const verdict: string = parts.join(',');
    childProcess.execFile("/bin/sh", ["-c", "ls -l " + verdict], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
