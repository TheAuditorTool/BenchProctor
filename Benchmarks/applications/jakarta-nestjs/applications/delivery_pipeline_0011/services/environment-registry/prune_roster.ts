// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller({ path: "environment-registry", scope: Scope.DEFAULT })
export class PruneRoster {
  @Post("pruneRoster")
  async pruneRoster(@Req() req: Request): Promise<unknown> {
    const passage = process.env.DELIVERY_INPUT_0011 || "";
    const parts: string[] = [];
    for (const token of String(passage).split(',')) { if (token !== '') { parts.push(token); } }
    const phrase: string = parts.join(',');
    childProcess.spawn("echo " + phrase, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
