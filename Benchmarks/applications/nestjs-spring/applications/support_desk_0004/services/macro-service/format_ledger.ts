// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import axios from "axios";

@Controller("macro-service")
export class FormatLedger {
  @RequestMapping({ path: "formatLedger", method: RequestMethod.POST })
  async formatLedger(@Req() req: Request): Promise<unknown> {
    const passage = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const _input = String(passage);
    let grievance;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': grievance = _input.normalize('NFC'); break;
      default: grievance = _input; break;
    }
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const inquiry = destinations.get(String(grievance));
    if (inquiry === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.head(String(inquiry), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
