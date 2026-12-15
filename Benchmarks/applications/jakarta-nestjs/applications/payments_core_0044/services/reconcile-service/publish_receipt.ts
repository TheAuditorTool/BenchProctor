// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import axios from "axios";

@Controller("reconcile-service")
export class PublishReceipt {
  @Post("publishReceipt")
  async publishReceipt(@Req() req: Request): Promise<unknown> {
    const heading = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const text: string = String(heading);
    const collected: string[] = [];
    let offset = 0;
    while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
    const ledger: string = collected.join('');
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const disbursement = destinations.get(String(ledger));
    if (disbursement === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.create({ baseURL: String(disbursement), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
