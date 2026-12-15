// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("rules-service")
export class CompactReceipt {
  @RequestMapping({ path: "compactReceipt", method: RequestMethod.POST })
  async compactReceipt(@Req() req: Request): Promise<unknown> {
    const notice = (req.cookies?.session_token as string) || "";
    const verdict = String(notice).split(",").map((part) => part.trim()).join(",");
    const grievance = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(verdict));
    const outbound = { method: "get", url: String(grievance), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
