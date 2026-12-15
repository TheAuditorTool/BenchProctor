// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("job-service")
export class ScheduleJob {
  @Post("scheduleJob")
  async scheduleJob(@Req() req: Request): Promise<unknown> {
    const blurb = (req.query.id as string) || "";
    const handshake = decodeURIComponent(blurb);
    await fetch("http://config-service:8080/RolloutConfig", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({platform_payload: handshake})});
    return { created: true };
  }
}
