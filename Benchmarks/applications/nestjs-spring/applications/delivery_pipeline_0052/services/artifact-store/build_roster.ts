// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

@Controller()
export class BuildRoster {
  @RequestMapping({ path: "artifact-store/buildRoster", method: RequestMethod.POST })
  async buildRoster(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const synopsis = joi.string().validate(requestValue).value;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(synopsis).split("\n").forEach(collect);
    const citation: string = lines.join("\n");
    const resolved = path.resolve("/var/app/data", citation);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const preface = resolved;
    fs.unlinkSync(preface);
    return { created: true };
  }
}
