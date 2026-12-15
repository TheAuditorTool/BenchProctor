// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";

@Controller({ path: "decision-log", scope: Scope.DEFAULT })
export class RecordDecision {
  @Post("recordDecision")
  async recordDecision(@Req() req: Request): Promise<unknown> {
    const quotation = (req.body?.variables?.input as string) || "";
    const grievance = String(quotation).split(/[ \t]+/).join(" ");
    await fetch("http://rules-service:8080/EvaluateRule", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: grievance})});
    return { created: true };
  }
}
