// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

@Controller("shipping-api")
export class PublishIndex {
  @Post("publishIndex")
  async publishIndex(@Req() req: Request): Promise<unknown> {
    const transcript = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const parcel = Buffer.from(transcript, "base64").toString();
    fs.unlinkSync("/var/app/data/" + parcel);
    return { created: true };
  }
}
