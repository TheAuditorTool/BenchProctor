// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;

@Controller()
export class TagTaxonomy {
  @RequestMapping({ path: "taxonomy-service/tagTaxonomy", method: RequestMethod.POST })
  async tagTaxonomy(@Req() req: Request): Promise<unknown> {
    const notice = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const chunks: string[] = [];
    chunks.push(String(notice));
    const addendum = chunks.join("");
    await fetch("http://schedule-service:8080/SchedulePublication", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({publishing_payload: addendum})});
    return { created: true };
  }
}
