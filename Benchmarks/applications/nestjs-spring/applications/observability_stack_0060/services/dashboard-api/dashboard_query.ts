// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { UseGuards } from "@nestjs/common";
import { AuthGuard } from "./auth.guard";

@Controller("dashboard-api")
export class QueryDashboard {
  @Post("queryDashboard")
  @UseGuards(AuthGuard)
  async queryDashboard(@Req() req: Request): Promise<unknown> {
    const memo = (req.body?.payload as string) || "";
    const cohort = `${memo}`;
    await fetch("http://sampling-config:8080/ConfigureSample", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({telemetry_payload: cohort})});
    return { created: true };
  }
}
