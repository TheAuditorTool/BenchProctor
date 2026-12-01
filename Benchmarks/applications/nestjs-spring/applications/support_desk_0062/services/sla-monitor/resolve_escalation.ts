// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as http from "http";

@Controller("sla-monitor")
export class ResolveEscalation {
  @Post("resolveEscalation")
  async resolveEscalation(@Req() req: Request): Promise<unknown> {
    const blurb = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    let inquiry;
    try { inquiry = JSON.parse(blurb).value || blurb; }
    catch (e) { inquiry = blurb; }
    http.get(inquiry);
    return { created: true };
  }
}
