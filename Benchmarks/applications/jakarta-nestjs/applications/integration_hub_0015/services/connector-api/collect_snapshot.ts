// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

@Controller()
export class CollectSnapshot {
  @RequestMapping({ path: "connector-api/collectSnapshot", method: RequestMethod.POST })
  async collectSnapshot(@Req() req: Request): Promise<unknown> {
    const note = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
    const fileContent = fs.readFileSync("/var/app/data/" + note, "utf8");
    return fileContent;
  }
}
