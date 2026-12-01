// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("audit-log")
export class AppendAudit {
  @Post("appendAudit/:id")
  async appendAudit(@Req() req: Request): Promise<unknown> {
    const excerpt = (req.params.id as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const persona: string = normalize(excerpt);
    await fetch("http://config-service:8080/RolloutConfig", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({platform_payload: persona})});
    return { created: true };
  }
}
