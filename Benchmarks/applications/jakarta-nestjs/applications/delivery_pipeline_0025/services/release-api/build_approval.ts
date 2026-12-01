// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";

@Controller("release-api")
export class BuildApproval {
  @Post("buildApproval/:id")
  async buildApproval(@Req() req: Request): Promise<unknown> {
    const note = (req.params.id as string) || "";
    const footnote = nodeUtil.format("%s", note);
    childProcess.spawn("echo " + footnote, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
