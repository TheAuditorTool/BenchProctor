// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller("alert-triage")
export class TriageAlert {
  @RequestMapping({ path: "triageAlert", method: RequestMethod.POST })
  async triageAlert(@Req() req: Request): Promise<unknown> {
    const memo = (req.body as string) || "";
    const verdict = String(memo).split(/[ \t]+/).join(" ");
    await fetch("http://watchlist-sync:8080/SyncWatchlist", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: verdict})});
    return { created: true };
  }
}
