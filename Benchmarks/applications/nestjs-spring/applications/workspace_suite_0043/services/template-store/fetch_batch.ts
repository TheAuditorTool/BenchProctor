// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller({ path: "template-store", scope: Scope.DEFAULT })
export class FetchBatch {
  @Post("fetchBatch")
  async fetchBatch(@Req() req: Request): Promise<unknown> {
    const note = (req.cookies?.session_token as string) || "";
    const footnote = Buffer.from(note, "base64").toString();
    if (!/^[a-zA-Z0-9_.%]+$/.test(footnote)) { throw new BadRequestException({error:"invalid"}); }
    childProcess.execFile("/bin/sh", ["-c", "ls -l " + footnote], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
