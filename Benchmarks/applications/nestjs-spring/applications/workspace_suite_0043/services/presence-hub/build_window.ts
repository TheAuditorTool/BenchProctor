// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller()
export class BuildWindow {
  @RequestMapping({ path: "presence-hub/buildWindow", method: RequestMethod.POST })
  async buildWindow(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["user-agent"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const note = _requestDoc.value;
    const footnote = [String(note), ""].filter((item) => item.length > 0)[0] ?? "";
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(footnote)) { throw new ForbiddenException({error:"forbidden"}); }
    const phrase = "/var/app/data/" + footnote;
    fs.writeFileSync(phrase, "data");
    return { created: true };
  }
}
