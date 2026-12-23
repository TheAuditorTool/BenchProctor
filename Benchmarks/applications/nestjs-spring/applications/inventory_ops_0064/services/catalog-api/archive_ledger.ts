// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;

@Controller("catalog-api")
export class ArchiveLedger {
  @RequestMapping({ path: "archiveLedger", method: RequestMethod.POST })
  async archiveLedger(@Req() req: Request): Promise<unknown> {
    const caption = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const restock: string = normalize(caption);
    return "<div>" + restock + "</div>";
  }
}
