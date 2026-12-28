// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as http from "http";

@Controller()
export class FormatProfile {
  @Post()
  async formatProfile(@Req() req: Request): Promise<unknown> {
    const passage = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const payload = { raw: passage, get value() { return String(this.raw).normalize("NFC"); } };
    const persona = payload.value;
    const caption = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(persona));
    http.get(caption);
    return { created: true };
  }
}
