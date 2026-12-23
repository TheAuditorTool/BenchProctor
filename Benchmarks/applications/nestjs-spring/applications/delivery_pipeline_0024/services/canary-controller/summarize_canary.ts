// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

@Controller("canary-controller")
export class SummarizeCanary {
  @Post("summarizeCanary")
  async summarizeCanary(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const passage = joi.string().validate(requestValue).value;
    const heading = [String(passage), ""].filter((item) => item.length > 0)[0] ?? "";
    const excerpt = path.resolve("/var/app/data", heading);
    if (!excerpt.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.writeFileSync(excerpt, "data");
    return { created: true };
  }
}
