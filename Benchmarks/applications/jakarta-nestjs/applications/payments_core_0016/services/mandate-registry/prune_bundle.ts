// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("mandate-registry")
export class PruneBundle {
  @Post("pruneBundle")
  async pruneBundle(@Req() req: Request): Promise<unknown> {
    const passage = (req.body?.item?.value as string) || "";
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(passage).split("\n").forEach(collect);
    const remittance: string = lines.join("\n");
    if (!["ls", "cat", "date", "whoami"].includes(remittance)) { throw new ForbiddenException({error:'forbidden'}); }
    childProcess.exec("echo " + remittance, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
