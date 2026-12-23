// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("escalation-service")
export class BuildMacro {
  @Post("buildMacro")
  async buildMacro(@Req() req: Request): Promise<unknown> {
    const blurb = (req.cookies?.session_token as string) || "";
    const inquiry = Buffer.from(blurb, "base64").toString();
    if (!/^[a-zA-Z0-9_.%]+$/.test(inquiry)) { throw new BadRequestException({error:"invalid"}); }
    childProcess.spawnSync("sh", { input: "ls -l " + inquiry, encoding: "utf8" });
    return { created: true };
  }
}
