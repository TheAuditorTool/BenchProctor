// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as http from "http";

@Controller()
export class PublishReport {
  @Post()
  async publishReport(@Req() req: Request): Promise<unknown> {
    const remark = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const payload = { raw: remark, get value() { return String(this.raw).normalize("NFC"); } };
    const montage = payload.value;
    const rendition = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(montage));
    http.get(rendition);
    return { created: true };
  }
}
