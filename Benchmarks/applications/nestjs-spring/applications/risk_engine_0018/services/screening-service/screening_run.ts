// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";

@Controller({ path: "screening-service", scope: Scope.DEFAULT })
export class RunScreening {
  @Post("runScreening/:id")
  async runScreening(@Req() req: Request): Promise<unknown> {
    const remark = (req.params.id as string) || "";
    const received = { value: String(remark), receivedAt: Date.now() };
    const { value: grievance } = received;
    await fetch("http://risk-api:8080/ScoreRisk", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: grievance})});
    return { created: true };
  }
}
