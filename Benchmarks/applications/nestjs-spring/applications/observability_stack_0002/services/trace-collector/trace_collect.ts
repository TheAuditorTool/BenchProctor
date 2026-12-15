// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class CollectTrace {
  @Post()
  async collectTrace(@Req() req: Request): Promise<unknown> {
    const headline = (req.query.id as string) || "";
    const cohort = String(headline).split(/[ \t]+/).join(" ");
    await fetch("http://metrics-ingest:8080/IngestMetric", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({telemetry_payload: cohort})});
    return { created: true };
  }
}
