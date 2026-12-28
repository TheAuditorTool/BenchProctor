// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller("watermark-service")
export class CompactRoster {
  @RequestMapping({ path: "compactRoster", method: RequestMethod.POST })
  async compactRoster(@Req() req: Request): Promise<unknown> {
    const passage = (req.headers.authorization as string) || "";
    const transform = (v: string): string => v.trim();
    const rendition: string = transform(passage);
    let montage = "";
    try { montage = fs.realpathSync(path.resolve("/var/app/data", rendition)); } catch { throw new ForbiddenException({error:"forbidden"}); }
    if (!montage.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.writeFileSync(montage, "data");
    return { created: true };
  }
}
