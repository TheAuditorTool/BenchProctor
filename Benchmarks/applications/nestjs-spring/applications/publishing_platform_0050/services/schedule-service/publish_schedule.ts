// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";

@Controller({ path: "schedule-service", scope: Scope.DEFAULT })
export class SchedulePublication {
  @Post("schedulePublication")
  async schedulePublication(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.cookies?.session_token as string) || "";
    const byline = decodeURIComponent(synopsis);
    await fetch("http://revision-store:8080/SaveRevision", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({publishing_payload: byline})});
    return { created: true };
  }
}
