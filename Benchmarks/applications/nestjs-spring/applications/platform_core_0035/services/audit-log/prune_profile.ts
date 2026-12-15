// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller("audit-log")
export class PruneProfile {
  @Post("pruneProfile")
  async pruneProfile(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const subject = joi.string().validate(requestValue).value;
    const tokens = String(subject).split(',').filter((t) => t.length > 0);
    const persona = tokens.join(' ');
    childProcess.spawnSync("sh", { input: "ls -l " + persona, encoding: "utf8" });
    return { created: true };
  }
}
