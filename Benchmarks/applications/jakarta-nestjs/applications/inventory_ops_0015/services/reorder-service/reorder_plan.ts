// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller({ path: "reorder-service", scope: Scope.DEFAULT })
export class PlanReorder {
  @Post("planReorder")
  async planReorder(@Req() req: Request): Promise<unknown> {
    const blurb = req.body.inventory_payload || "";
    await axios.post(String(blurb), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
