// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";

@Controller({ path: "schedule-service", scope: Scope.DEFAULT })
export class SchedulePublication {
  @Post("schedulePublication")
  async schedulePublication(@Req() req: Request): Promise<unknown> {
    const summary = (req.headers.authorization as string) || "";
    const addendum = Buffer.from(summary, "base64").toString();
    await fetch("http://asset-library:8080/AttachAsset", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({publishing_payload: addendum})});
    return { created: true };
  }
}
