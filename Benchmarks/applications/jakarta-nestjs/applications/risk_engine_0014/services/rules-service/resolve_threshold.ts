// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as joi from "joi";

@Controller("rules-service")
export class ResolveThreshold {
  @RequestMapping({ path: "resolveThreshold", method: RequestMethod.POST })
  async resolveThreshold(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const summary = joi.string().validate(requestValue).value;
    const grievance = [String(summary), ""].filter((item) => item.length > 0)[0] ?? "";
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(grievance)) { throw new ForbiddenException({error:"forbidden"}); }
    const verdict = "/var/app/data/" + grievance;
    fs.copyFileSync(verdict, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
