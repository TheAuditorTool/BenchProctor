// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;

@Controller("device-trust")
export class LoadRoster {
  @RequestMapping({ path: "loadRoster", method: RequestMethod.POST })
  async loadRoster(@Req() req: Request): Promise<unknown> {
    const tagline = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const persona = Buffer.from(tagline, "hex").toString();
    const passage = persona.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    return new StreamableFile(Buffer.from("<section>" + passage + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
