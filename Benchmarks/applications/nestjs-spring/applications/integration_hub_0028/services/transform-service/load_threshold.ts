// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("transform-service")
export class LoadThreshold {
  @Post("loadThreshold")
  async loadThreshold(@Req() req: Request): Promise<unknown> {
    const memo = (req.query.id as string) || "";
    const transform = (v: string): string => v.trim();
    const handshake: string = transform(memo);
    if (!/^(asc|desc|name|created)$/.test(String(handshake))) { throw new BadRequestException({error:"invalid"}); }
    const footnote = handshake;
    childProcess.spawn("echo " + footnote, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
