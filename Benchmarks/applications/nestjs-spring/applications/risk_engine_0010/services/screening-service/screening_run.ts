// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class RunScreening {
  @RequestMapping({ path: "screening-service/runScreening", method: RequestMethod.POST })
  async runScreening(@Req() req: Request): Promise<unknown> {
    const passage = (req.body as string) || "";
    const _raw = passage;
    const verdict = (_raw && _raw.length > 0) ? _raw : 'default';
    await fetch("http://risk-api:8080/ScoreRisk", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: verdict})});
    return { created: true };
  }
}
