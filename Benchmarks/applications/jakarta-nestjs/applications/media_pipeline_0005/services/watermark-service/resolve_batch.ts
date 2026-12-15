// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

@Controller("watermark-service")
export class ResolveBatch {
  @Post("resolveBatch")
  async resolveBatch(@Req() req: Request): Promise<unknown> {
    const footnote = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
    const _input = String(footnote);
    let montage;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': montage = _input.normalize('NFC'); break;
      default: montage = _input; break;
    }
    fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + montage);
    return { created: true };
  }
}
