// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import axios from "axios";

@Controller()
export class SummarizeLedger {
  @Post()
  async summarizeLedger(@Req() req: Request): Promise<unknown> {
    const transcript = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const parts: string[] = [];
    for (const token of String(transcript).split(',')) { if (token !== '') { parts.push(token); } }
    const disbursement: string = parts.join(',');
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const remittance = destinations.get(String(disbursement));
    if (remittance === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.create({ baseURL: String(remittance), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
