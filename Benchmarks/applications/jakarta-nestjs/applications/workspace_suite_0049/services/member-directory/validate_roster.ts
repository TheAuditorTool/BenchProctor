// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;

@Controller("member-directory")
export class ValidateRoster {
  @Post("validateRoster")
  async validateRoster(@Req() req: Request): Promise<unknown> {
    const synopsis = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const _raw = synopsis;
    const transcript = (_raw && _raw.length > 0) ? _raw : 'default';
    const footnote = transcript.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    return "<div>" + footnote + "</div>";
  }
}
