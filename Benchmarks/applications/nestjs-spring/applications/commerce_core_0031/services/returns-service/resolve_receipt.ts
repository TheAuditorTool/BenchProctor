// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller("returns-service")
export class ResolveReceipt {
  @Post("resolveReceipt")
  async resolveReceipt(@Req() req: Request): Promise<unknown> {
    const remark = (req.headers.referer as string) || "";
    const _input = String(remark);
    let voucher;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': voucher = _input.normalize('NFC'); break;
      default: voucher = _input; break;
    }
    const resolved = path.resolve("/var/app/data", voucher);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const backorder = resolved;
    fs.unlinkSync(backorder);
    return { created: true };
  }
}
