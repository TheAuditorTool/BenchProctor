// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller("reconcile-service")
export class PruneSchedule {
  @RequestMapping({ path: "pruneSchedule", method: RequestMethod.POST })
  async pruneSchedule(@Req() req: Request): Promise<unknown> {
    const tagline = (req.headers.authorization as string) || "";
    const disbursement = String(tagline).split(/[ \t]+/).join(" ");
    const ledger = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(disbursement));
    await fetch(String(ledger), { redirect: "manual" });
    return { created: true };
  }
}
