// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

@Controller()
export class VerifyDigest {
  @RequestMapping({ path: "stock-ledger/verifyDigest", method: RequestMethod.POST })
  async verifyDigest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const snippet = joi.string().validate(requestValue).value;
    const text: string = String(snippet);
    const collected: string[] = [];
    let offset = 0;
    while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
    const restock: string = collected.join('');
    const backorder = path.resolve("/var/app/data", restock);
    if (!backorder.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.writeFileSync(backorder, "data");
    return { created: true };
  }
}
