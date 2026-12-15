// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";

@Controller({ path: "watchlist-sync", scope: Scope.DEFAULT })
export class SyncWatchlist {
  @Post("syncWatchlist")
  async syncWatchlist(@Req() req: Request): Promise<unknown> {
    const heading = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
    const [grievance] = String(heading).split(',');
    await fetch("http://decision-log:8080/RecordDecision", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: grievance})});
    return { created: true };
  }
}
