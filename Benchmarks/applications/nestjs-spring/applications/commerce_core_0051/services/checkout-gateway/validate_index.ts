// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller("checkout-gateway")
export class ValidateIndex {
  @Post("validateIndex")
  async validateIndex(@Req() req: Request): Promise<unknown> {
    const summary = (req.headers.origin as string) || "";
    const [voucher] = String(summary).split(',');
    const resolved = path.resolve("/var/app/data", voucher);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const backorder = resolved;
    const fileContent = fs.readFileSync(backorder, "utf8");
    return fileContent;
  }
}
