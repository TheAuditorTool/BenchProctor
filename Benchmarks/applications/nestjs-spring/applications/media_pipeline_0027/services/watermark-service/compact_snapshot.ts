// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import * as zod from "zod";

@Controller()
export class CompactSnapshot {
  @RequestMapping({ path: "watermark-service/compactSnapshot", method: RequestMethod.POST })
  async compactSnapshot(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-host"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const subject = _boundInput.success ? _boundInput.data : requestValue;
    const montage = String(subject).split(",").map((part) => part.trim()).join(",");
    const rendition = path.resolve("/var/app/data", montage);
    if (!rendition.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.copyFileSync(rendition, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
