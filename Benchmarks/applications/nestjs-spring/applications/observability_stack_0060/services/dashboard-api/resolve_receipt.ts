// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller("dashboard-api")
export class ResolveReceipt {
  @Post("resolveReceipt")
  async resolveReceipt(@Req() req: Request): Promise<unknown> {
    const memo = (req.body as string) || "";
    const cohort = String(memo).replace(/\u0000/g, "");
    http.get(cohort);
    return { created: true };
  }
}
