// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("rollback-service")
export class TriggerRollback {
  @Post("triggerRollback")
  async triggerRollback(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.body?.payload as string) || "";
    const tokens = String(synopsis).split(',').filter((t) => t.length > 0);
    const summary = tokens.join(' ');
    await fetch("http://artifact-store:8080/PublishArtifact", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: summary})});
    return { created: true };
  }
}
