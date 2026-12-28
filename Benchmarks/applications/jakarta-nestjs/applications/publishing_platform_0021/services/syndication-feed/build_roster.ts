// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import * as zod from "zod";

@Controller("syndication-feed")
export class BuildRoster {
  @RequestMapping({ path: "buildRoster", method: RequestMethod.POST })
  async buildRoster(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-for"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const preface = _boundInput.success ? _boundInput.data : requestValue;
    const byline = preface != null ? preface : '';
    const addendum = "/var/app/data/" + path.basename(byline);
    fs.writeFileSync(addendum, "data");
    return { created: true };
  }
}
