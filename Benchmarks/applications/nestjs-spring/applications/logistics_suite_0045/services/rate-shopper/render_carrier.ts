// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

@Controller("rate-shopper")
export class RenderCarrier {
  @Post("renderCarrier")
  async renderCarrier(@Req() req: Request): Promise<unknown> {
    const preface = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
    const parcel = preface != null ? preface : '';
    const resolved = path.resolve("/var/app/data", parcel);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const consignment = resolved;
    fs.writeFileSync(consignment, "data");
    return { created: true };
  }
}
