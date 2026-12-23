// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller({ path: "decision-log", scope: Scope.DEFAULT })
export class LoadSchedule {
  @Post("loadSchedule")
  async loadSchedule(@Req() req: Request): Promise<unknown> {
    const notice = process.env.RISK_INPUT_0042 || "";
    const options = Object.assign({ value: "", mode: "plain" }, { value: String(notice) });
    const verdict = options.value;
    const grievance = path.resolve("/var/app/data", verdict);
    if (!grievance.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.writeFileSync(grievance, "data");
    return { created: true };
  }
}
