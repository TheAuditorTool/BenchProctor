// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("alert-triage")
export class TriageAlert {
  @Post("triageAlert")
  async triageAlert(@Req() req: Request): Promise<unknown> {
    const headline = (req.body?.field as string) || "";
    const _raw = headline;
    const verdict = (_raw && _raw.length > 0) ? _raw : 'default';
    await fetch("http://risk-api:8080/ScoreRisk", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: verdict})});
    return { created: true };
  }
}
