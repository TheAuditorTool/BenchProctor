// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

@Controller()
export class CollectManifest {
  @Post()
  async collectManifest(@Req() req: Request): Promise<unknown> {
    const transcript = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
    const _input = String(transcript);
    let voucher;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': voucher = _input.normalize('NFC'); break;
      default: voucher = _input; break;
    }
    const resolved = path.resolve("/var/app/data", voucher);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const backorder = resolved;
    fs.copyFileSync(backorder, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
