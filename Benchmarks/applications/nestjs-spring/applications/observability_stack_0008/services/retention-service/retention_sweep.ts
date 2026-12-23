// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("retention-service")
export class SweepRetention {
  @Post("sweepRetention")
  async sweepRetention(@Req() req: Request): Promise<unknown> {
    const preface = process.env.TELEMETRY_INPUT_0008 || "";
    const [gauge] = String(preface).split(',');
    await fetch("http://log-shipper:8080/ShipLog", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({telemetry_payload: gauge})});
    return { created: true };
  }
}
