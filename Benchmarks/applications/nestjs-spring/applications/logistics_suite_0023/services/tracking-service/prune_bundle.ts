// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

@Controller("tracking-service")
export class PruneBundle {
  @Post("pruneBundle")
  async pruneBundle(@Req() req: Request): Promise<unknown> {
    const caption = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const parcel = String(caption).replace(/\u0000/g, "");
    const consignment = path.resolve("/var/app/data", parcel);
    if (!consignment.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.unlinkSync(consignment);
    return { created: true };
  }
}
