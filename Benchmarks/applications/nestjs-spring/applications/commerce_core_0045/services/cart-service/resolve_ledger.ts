// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

@Controller()
export class ResolveLedger {
  @RequestMapping({ path: "cart-service/resolveLedger", method: RequestMethod.POST })
  async resolveLedger(@Req() req: Request): Promise<unknown> {
    const heading = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const tokens = String(heading).split(',').filter((t) => t.length > 0);
    const backorder = tokens.join(' ');
    const resolved = path.resolve("/var/app/data", backorder);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const voucher = resolved;
    const fileContent = fs.readFileSync(voucher, "utf8");
    return fileContent;
  }
}
