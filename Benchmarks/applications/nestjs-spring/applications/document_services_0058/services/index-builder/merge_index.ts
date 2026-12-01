// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("index-builder")
export class MergeIndex {
  @Post("mergeIndex")
  async mergeIndex(@Req() req: Request): Promise<unknown> {
    const heading = (req.body?.payload as string) || "";
    let addendum;
    try { addendum = JSON.parse(heading).value || ""; }
    catch (e) { addendum = String(heading); }
    childProcess.spawn("echo " + addendum, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
