// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("pricing-service")
export class SummarizeThreshold {
  @RequestMapping({ path: "summarizeThreshold", method: RequestMethod.POST })
  async summarizeThreshold(@Req() req: Request): Promise<unknown> {
    const heading = (req.cookies?.session_token as string) || "";
    const parts: string[] = [];
    for (const token of String(heading).split(',')) { if (token !== '') { parts.push(token); } }
    const backorder: string = parts.join(',');
    if (!/^[a-zA-Z0-9_.%]+$/.test(backorder)) { throw new BadRequestException({error:"invalid"}); }
    const voucher = backorder;
    childProcess.spawnSync("sh", { input: "ls -l " + voucher, encoding: "utf8" });
    return { created: true };
  }
}
