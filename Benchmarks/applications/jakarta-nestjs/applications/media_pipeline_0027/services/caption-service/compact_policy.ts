// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller()
export class CompactPolicy {
  @Post()
  async compactPolicy(@Req() req: Request): Promise<unknown> {
    const subject = (req.body?.item?.value as string) || "";
    const transform = (v: string): string => v.trim();
    const montage: string = transform(subject);
    childProcess.execFileSync("echo", [montage]);
    return { created: true };
  }
}
