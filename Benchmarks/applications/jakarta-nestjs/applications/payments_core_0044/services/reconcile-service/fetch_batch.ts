// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("reconcile-service")
export class FetchBatch {
  @Post("fetchBatch")
  async fetchBatch(@Req() req: Request): Promise<unknown> {
    const heading = (req.body?.multipart_field as string) || "";
    const ledger = heading != null ? heading : '';
    const disbursement = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(ledger));
    await fetch(String(disbursement), { redirect: "manual" });
    return { created: true };
  }
}
