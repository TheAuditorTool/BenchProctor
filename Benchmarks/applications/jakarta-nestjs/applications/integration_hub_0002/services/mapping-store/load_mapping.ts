// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("mapping-store")
export class LoadMapping {
  @Post("loadMapping")
  async loadMapping(@Req() req: Request): Promise<unknown> {
    const phrase = (req.query.id as string) || "";
    childProcess.execSync("echo " + phrase);
    return { created: true };
  }
}
