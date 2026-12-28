// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";

@Controller({ path: "rollback-service", scope: Scope.DEFAULT })
export class TriggerRollback {
  @Post("triggerRollback/:id")
  async triggerRollback(@Req() req: Request): Promise<unknown> {
    const note = (req.params.id as string) || "";
    const received = { value: String(note), receivedAt: Date.now() };
    const { value: summary } = received;
    await fetch("http://deploy-service:8080/RunDeploy", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: summary})});
    return { created: true };
  }
}
