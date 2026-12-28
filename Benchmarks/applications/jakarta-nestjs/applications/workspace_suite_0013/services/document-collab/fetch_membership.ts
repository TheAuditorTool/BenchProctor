// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as net from "net";

@Controller("document-collab")
export class FetchMembership {
  @RequestMapping({ path: "fetchMembership", method: RequestMethod.POST })
  async fetchMembership(@Req() req: Request): Promise<unknown> {
    const notice = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const fields = new Map([["value", String(notice)]]);
    const memo = fields.get("value") ?? "";
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const passage = destinations.get(String(memo));
    if (passage === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    net.connect(80, new URL(String(passage)).hostname);
    return { created: true };
  }
}
