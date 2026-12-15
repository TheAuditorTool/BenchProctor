// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

@Controller("customs-service")
export class RotateConfig {
  @RequestMapping({ path: "rotateConfig", method: RequestMethod.POST })
  async rotateConfig(@Req() req: Request): Promise<unknown> {
    const tagline = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    let parcel;
    try { parcel = JSON.parse(tagline).value || tagline; }
    catch (e) { parcel = tagline; }
    fs.writeFileSync("/var/uploads/" + parcel, "data");
    return { created: true };
  }
}
