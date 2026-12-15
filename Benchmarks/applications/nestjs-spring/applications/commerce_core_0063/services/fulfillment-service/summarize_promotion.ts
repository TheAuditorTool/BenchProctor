// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller()
export class SummarizePromotion {
  @RequestMapping({ path: "fulfillment-service/summarizePromotion", method: RequestMethod.POST })
  async summarizePromotion(@Req() req: Request): Promise<unknown> {
    const snippet = (req.headers["x-forwarded-host"] as string) || "";
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(snippet).split("\n").forEach(collect);
    const voucher: string = lines.join("\n");
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const backorder = destinations.get(String(voucher));
    if (backorder === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.post(String(backorder), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
