// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller()
export class ExportProfile {
  @RequestMapping({ path: "taxonomy-service/exportProfile", method: RequestMethod.POST })
  async exportProfile(@Req() req: Request): Promise<unknown> {
    const notice = (req.cookies?.session_token as string) || "";
    const addendum = Buffer.from(notice, "base64").toString();
    if (!/^(asc|desc|name|created)$/.test(String(addendum))) { throw new BadRequestException({error:"invalid"}); }
    const byline = addendum;
    childProcess.spawnSync("sh", { input: "ls -l " + byline, encoding: "utf8" });
    return { created: true };
  }
}
