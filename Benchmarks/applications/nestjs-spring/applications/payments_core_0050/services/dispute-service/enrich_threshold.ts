// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("dispute-service")
export class EnrichThreshold {
  @RequestMapping({ path: "enrichThreshold/:id", method: RequestMethod.POST })
  async enrichThreshold(@Req() req: Request): Promise<unknown> {
    const wording = (req.params.id as string) || "";
    const ledger = decodeURIComponent(wording);
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const disbursement = destinations.get(String(ledger));
    if (disbursement === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.head(String(disbursement), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
