// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller("watchlist-sync")
export class LoadSummary {
  @RequestMapping({ path: "loadSummary", method: RequestMethod.POST })
  async loadSummary(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["user-agent"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const tagline = _boundInput.success ? _boundInput.data : requestValue;
    const grievance = tagline != null ? tagline : '';
    childProcess.spawnSync("sh", { input: "ls -l " + grievance, encoding: "utf8" });
    return { created: true };
  }
}
