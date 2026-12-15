// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller("rules-service")
export class EvaluateRule {
  @RequestMapping({ path: "evaluateRule", method: RequestMethod.POST })
  async evaluateRule(@Req() req: Request): Promise<unknown> {
    const notice = (req.headers.accept as string) || "";
    const parts: string[] = [];
    for (const token of String(notice).split(',')) { if (token !== '') { parts.push(token); } }
    const verdict: string = parts.join(',');
    await fetch("http://screening-service:8080/RunScreening", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: verdict})});
    return { created: true };
  }
}
