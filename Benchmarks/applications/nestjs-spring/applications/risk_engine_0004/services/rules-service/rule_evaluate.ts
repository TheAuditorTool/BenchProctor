// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class EvaluateRule {
  @RequestMapping({ path: "rules-service/evaluateRule", method: RequestMethod.POST })
  async evaluateRule(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.headers.accept as string) || "";
    const options = Object.assign({ value: "", mode: "plain" }, { value: String(subtitle) });
    const grievance = options.value;
    await fetch("http://risk-api:8080/ScoreRisk", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: grievance})});
    return { created: true };
  }
}
