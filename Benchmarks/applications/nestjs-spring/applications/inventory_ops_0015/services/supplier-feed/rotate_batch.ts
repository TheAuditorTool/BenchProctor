// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

@Controller()
export class RotateBatch {
  @Post()
  async rotateBatch(@Req() req: Request): Promise<unknown> {
    const snippet = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
    const tokens = String(snippet).split(',').filter((t) => t.length > 0);
    const backorder = tokens.join(' ');
    fs.writeFileSync("/var/uploads/" + backorder, "data");
    return { created: true };
  }
}
