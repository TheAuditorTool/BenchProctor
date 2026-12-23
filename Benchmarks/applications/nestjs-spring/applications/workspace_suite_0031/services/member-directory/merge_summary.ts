// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

@Controller("member-directory")
export class MergeSummary {
  @RequestMapping({ path: "mergeSummary", method: RequestMethod.POST })
  async mergeSummary(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.field as string) || "";
    const caption = joi.string().validate(requestValue).value;
    const synopsis = decodeURIComponent(caption);
    const snippet = path.resolve("/var/app/data", synopsis);
    if (!snippet.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const fileContent = fs.readFileSync(snippet, "utf8");
    return fileContent;
  }
}
