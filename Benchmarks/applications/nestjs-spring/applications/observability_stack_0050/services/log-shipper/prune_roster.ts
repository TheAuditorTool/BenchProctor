// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

@Controller("log-shipper")
export class PruneRoster {
  @Post("pruneRoster")
  async pruneRoster(@Req() req: Request): Promise<unknown> {
    const subtitle = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
    const parts: string[] = [];
    for (const token of String(subtitle).split(',')) { parts.push(token); }
    const gauge: string = parts.join(',');
    fs.unlinkSync("/var/app/data/" + gauge);
    return { created: true };
  }
}
