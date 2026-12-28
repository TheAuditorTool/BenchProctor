// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

@Controller()
export class CollectBatch {
  @Post()
  async collectBatch(@Req() req: Request): Promise<unknown> {
    const excerpt = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
    let consignment;
    try { consignment = JSON.parse(excerpt).value || excerpt; }
    catch (e) { consignment = excerpt; }
    fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + consignment);
    return { created: true };
  }
}
