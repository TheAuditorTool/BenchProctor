// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";

@Controller("audit-log")
export class ResolveSecret {
  @RequestMapping({ path: "resolveSecret", method: RequestMethod.POST })
  async resolveSecret(@Req() req: Request): Promise<unknown> {
    const subtitle = process.env.PLATFORM_INPUT_0034 || "";
    const handshake = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", subtitle);
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(handshake)) { throw new ForbiddenException({error:"forbidden"}); }
    const persona = "/var/app/data/" + handshake;
    fs.writeFileSync(persona, "data");
    return { created: true };
  }
}
