// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("message-api")
export class EnrichCheckpoint {
  @Post("enrichCheckpoint")
  async enrichCheckpoint(@Req() req: Request): Promise<unknown> {
    const footnote = (req.headers["user-agent"] as string) || "";
    const bulletin = footnote != null ? footnote : '';
    if (!/^[a-zA-Z0-9_.%]+$/.test(bulletin)) { throw new BadRequestException({error:"invalid"}); }
    const paragraph = bulletin;
    childProcess.execSync("echo " + paragraph);
    return { created: true };
  }
}
