// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller("rules-service")
export class FetchRoster {
  @RequestMapping({ path: "fetchRoster", method: RequestMethod.POST })
  async fetchRoster(@Req() req: Request): Promise<unknown> {
    const notice = (req.headers.referer as string) || "";
    const verdict = decodeURIComponent(notice);
    const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(String(verdict));
    if (!_parsed.success) { throw new BadRequestException({error:"invalid"}); }
    const grievance = _parsed.data;
    childProcess.spawnSync("sh", { input: "ls -l " + grievance, encoding: "utf8" });
    return { created: true };
  }
}
