// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import { UseGuards } from "@nestjs/common";
import { AuthGuard } from "./auth.guard";

@Controller("watchlist-sync")
export class SyncWatchlist {
  @RequestMapping({ path: "syncWatchlist", method: RequestMethod.POST })
  @UseGuards(AuthGuard)
  async syncWatchlist(@Req() req: Request): Promise<unknown> {
    const tagline = (req.query.id as string) || "";
    const grievance = String(tagline).split(/[ \t]+/).join(" ");
    await fetch("http://decision-log:8080/RecordDecision", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: grievance})});
    return { created: true };
  }
}
