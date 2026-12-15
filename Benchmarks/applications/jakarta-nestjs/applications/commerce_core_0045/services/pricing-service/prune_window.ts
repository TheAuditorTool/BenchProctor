// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import * as zod from "zod";

@Controller("pricing-service")
export class PruneWindow {
  @RequestMapping({ path: "pruneWindow", method: RequestMethod.POST })
  async pruneWindow(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const heading = _boundInput.success ? _boundInput.data : requestValue;
    const chunks: string[] = [];
    chunks.push(String(heading));
    const backorder = chunks.join("");
    const resolved = path.resolve("/var/app/data", backorder);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const voucher = resolved;
    const fileContent = fs.readFileSync(voucher, "utf8");
    return fileContent;
  }
}
