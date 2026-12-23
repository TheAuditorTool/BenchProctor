// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller()
export class NormalizeRoster {
  @Post()
  async normalizeRoster(@Req() req: Request): Promise<unknown> {
    const transcript = (req.body?.item?.value as string) || "";
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(transcript).split("\n").forEach(collect);
    const disbursement: string = lines.join("\n");
    childProcess.spawn("echo " + disbursement, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
