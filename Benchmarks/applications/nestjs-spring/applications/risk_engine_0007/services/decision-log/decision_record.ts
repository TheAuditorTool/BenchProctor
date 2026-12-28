// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { UseGuards } from "@nestjs/common";
import { AuthGuard } from "./auth.guard";

@Controller()
export class RecordDecision {
  @Post()
  @UseGuards(AuthGuard)
  async recordDecision(@Req() req: Request): Promise<unknown> {
    const headline = (req.headers["x-forwarded-host"] as string) || "";
    const [verdict] = String(headline).split(',');
    await fetch("http://screening-service:8080/RunScreening", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: verdict})});
    return { created: true };
  }
}
