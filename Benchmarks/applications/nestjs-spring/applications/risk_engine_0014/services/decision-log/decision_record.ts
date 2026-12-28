// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class RecordDecision {
  @Post()
  async recordDecision(@Req() req: Request): Promise<unknown> {
    const summary = (req.body as string) || "";
    const grievance = String(summary).split(/[ \t]+/).join(" ");
    await fetch("http://rules-service:8080/EvaluateRule", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: grievance})});
    return { created: true };
  }
}
