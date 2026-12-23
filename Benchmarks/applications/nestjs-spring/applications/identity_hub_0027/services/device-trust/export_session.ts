// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;

@Controller()
export class ExportSession {
  @RequestMapping({ path: "device-trust/exportSession", method: RequestMethod.POST })
  async exportSession(@Req() req: Request): Promise<unknown> {
    const subtitle = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const [persona] = String(subtitle).split(',');
    return new StreamableFile(Buffer.from("<section>" + String(persona).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;") + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
