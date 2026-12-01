// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("presence-hub")
export class NormalizeComment {
  @Post("normalizeComment")
  async normalizeComment(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.cookies?.session_token as string) || "";
    const capture = (v: string) => (): string => v.trim();
    const readInput = capture(synopsis);
    const transcript: string = readInput();
    childProcess.execFileSync("echo", [transcript]);
    return { created: true };
  }
}
