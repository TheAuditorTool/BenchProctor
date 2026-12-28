// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;

@Controller()
export class EnrichComment {
  @RequestMapping({ path: "share-service/enrichComment", method: RequestMethod.POST })
  async enrichComment(@Req() req: Request): Promise<unknown> {
    const phrase = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const received = { value: String(phrase), receivedAt: Date.now() };
    const { value: footnote } = received;
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const memo = destinations.get(String(footnote));
    if (memo === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await fetch(String(memo), { redirect: "manual" });
    return { created: true };
  }
}
