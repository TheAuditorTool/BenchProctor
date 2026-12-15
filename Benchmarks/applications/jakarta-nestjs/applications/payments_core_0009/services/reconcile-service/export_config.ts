// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import Handlebars from "handlebars";

@Controller()
export class ExportConfig {
  @RequestMapping({ path: "reconcile-service/exportConfig", method: RequestMethod.POST })
  async exportConfig(@Req() req: Request): Promise<unknown> {
    const headline = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const ledger = String(headline).split(/[ \t]+/).join(" ");
    const _clean = shared.sanitizeHtml(ledger);
    const remittance = _clean;
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: remittance });
    return page;
  }
}
