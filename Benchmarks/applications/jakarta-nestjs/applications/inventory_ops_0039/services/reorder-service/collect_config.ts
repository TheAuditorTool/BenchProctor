// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nodeSerialize from "node-serialize";

@Controller("reorder-service")
export class CollectConfig {
  @Post("collectConfig")
  async collectConfig(@Req() req: Request): Promise<unknown> {
    const snippet = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const payload = { raw: snippet, get value() { return String(this.raw).normalize("NFC"); } };
    const backorder = payload.value;
    const _record = JSON.parse(backorder);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
