// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class SearchKnowledge {
  @Post()
  async searchKnowledge(@Req() req: Request): Promise<unknown> {
    const blurb = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const inquiry = [String(blurb), ""].filter((item) => item.length > 0)[0] ?? "";
    await fetch("http://escalation-service:8080/RaiseEscalation", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: inquiry})});
    return { created: true };
  }
}
