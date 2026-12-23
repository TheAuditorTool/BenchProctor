// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import { UseGuards } from "@nestjs/common";
import { AuthGuard } from "./auth.guard";

@Controller({ path: "payout-service", scope: Scope.DEFAULT })
export class SchedulePayout {
  @Post("schedulePayout")
  @UseGuards(AuthGuard)
  async schedulePayout(@Req() req: Request): Promise<unknown> {
    const headline = (req.headers["x-forwarded-host"] as string) || "";
    const [ledger] = String(headline).split(',');
    await fetch("http://fx-service:8080/ConvertFx", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: ledger})});
    return { created: true };
  }
}
