// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import isoDompurify from "isomorphic-dompurify";
import Handlebars from "handlebars";

@Controller()
export class FetchSnapshot {
  @Post()
  async fetchSnapshot(@Req() req: Request): Promise<unknown> {
    const note = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const _raw = note;
    const handshake = (_raw && _raw.length > 0) ? _raw : 'default';
    const _clean = isoDompurify.sanitize(String(handshake));
    const blurb = _clean;
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: blurb });
    return page;
  }
}
