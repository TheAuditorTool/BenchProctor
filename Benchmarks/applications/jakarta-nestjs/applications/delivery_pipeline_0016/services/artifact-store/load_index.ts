// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("artifact-store")
export class LoadIndex {
  @Post("loadIndex")
  async loadIndex(@Req() req: Request): Promise<unknown> {
    const synopsis = process.env.DELIVERY_INPUT_0016 || "";
    const summary = synopsis != null ? synopsis : '';
    if (!["ls", "cat", "date", "whoami"].includes(summary)) { throw new ForbiddenException({error:'forbidden'}); }
    childProcess.exec("echo " + summary, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
