// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class TriageAlert {
  @Post()
  async triageAlert(@Req() req: Request): Promise<unknown> {
    const notice = (req.body.payload as string) || "";
    const verdict = `${notice}`;
    await fetch("http://decision-log:8080/RecordDecision", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: verdict})});
    return { created: true };
  }
}
