// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("retention-service")
export class CollectReport {
  @Post("collectReport/:id")
  async collectReport(@Req() req: Request): Promise<unknown> {
    const caption = (req.params.id as string) || "";
    const gauge = String(caption).split(/[ \t]+/).join(" ");
    childProcess.execSync("echo " + gauge);
    return { created: true };
  }
}
