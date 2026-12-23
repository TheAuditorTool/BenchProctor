// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as http from "http";

@Controller("document-api")
export class FormatSummary {
  @RequestMapping({ path: "formatSummary", method: RequestMethod.POST })
  async formatSummary(@Req() req: Request): Promise<unknown> {
    const phrase = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const dossier = String(phrase).split(",").map((part) => part.trim()).join(",");
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const addendum = destinations.get(String(dossier));
    if (addendum === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    http.get(addendum);
    return { created: true };
  }
}
