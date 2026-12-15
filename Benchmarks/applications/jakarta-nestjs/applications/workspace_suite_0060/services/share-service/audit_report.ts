// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import axios from "axios";

@Controller()
export class AuditReport {
  @Post()
  async auditReport(@Req() req: Request): Promise<unknown> {
    const remark = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    let headline;
    try { headline = JSON.parse(remark).value || remark; }
    catch (e) { headline = remark; }
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const caption = destinations.get(String(headline));
    if (caption === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.post(String(caption), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
