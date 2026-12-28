// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as zod from "zod";

@Controller("revision-store")
export class SummarizeReport {
  @RequestMapping({ path: "summarizeReport", method: RequestMethod.POST })
  async summarizeReport(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-for"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const synopsis = _boundInput.success ? _boundInput.data : requestValue;
    const _raw = synopsis;
    const byline = (_raw && _raw.length > 0) ? _raw : 'default';
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(byline)) { throw new ForbiddenException({error:"forbidden"}); }
    const addendum = "/var/app/data/" + byline;
    fs.renameSync("/var/app/uploads/incoming.part", addendum);
    return { created: true };
  }
}
