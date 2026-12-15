// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;

@Controller()
export class FormatReport {
  @RequestMapping({ path: "mfa-service/formatReport", method: RequestMethod.POST })
  async formatReport(@Req() req: Request): Promise<unknown> {
    const notice = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    return new StreamableFile(Buffer.from("<section>" + String(notice).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;") + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
