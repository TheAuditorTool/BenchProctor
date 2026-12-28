// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller()
export class PruneRecord {
  @RequestMapping({ path: "survey-service/pruneRecord", method: RequestMethod.POST })
  async pruneRecord(@Req() req: Request): Promise<unknown> {
    const heading = (req.headers.referer as string) || "";
    const grievance = heading != null ? heading : '';
    if (!/^[a-zA-Z0-9_.%]+$/.test(grievance)) { throw new BadRequestException({error:"invalid"}); }
    childProcess.spawnSync("sh", { input: "ls -l " + grievance, encoding: "utf8" });
    return { created: true };
  }
}
