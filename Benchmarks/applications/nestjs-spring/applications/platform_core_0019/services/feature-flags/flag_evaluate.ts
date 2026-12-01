// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("feature-flags")
export class EvaluateFlag {
  @Post("evaluateFlag")
  async evaluateFlag(@Req() req: Request): Promise<unknown> {
    const passage = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
    const tokens = String(passage).split(',').filter((t) => t.length > 0);
    const persona = tokens.join(' ');
    await fetch("http://config-service:8080/RolloutConfig", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({platform_payload: persona})});
    return { created: true };
  }
}
