// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("supplier-feed")
export class ResolveWindow {
  @RequestMapping({ path: "resolveWindow", method: RequestMethod.POST })
  async resolveWindow(@Req() req: Request): Promise<unknown> {
    const preface = (req.cookies?.session_token as string) || "";
    const transform = (v: string): string => v.trim();
    const backorder: string = transform(preface);
    childProcess.spawnSync("sh", { input: "ls -l " + backorder, encoding: "utf8" });
    return { created: true };
  }
}
