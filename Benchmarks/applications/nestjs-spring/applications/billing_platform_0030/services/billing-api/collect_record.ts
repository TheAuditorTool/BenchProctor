// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;

@Controller("billing-api")
export class CollectRecord {
  @Post("collectRecord")
  async collectRecord(@Req() req: Request): Promise<unknown> {
    const snippet = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const arrears = Buffer.from(snippet, "hex").toString();
    return new StreamableFile(Buffer.from("<section>" + arrears + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
