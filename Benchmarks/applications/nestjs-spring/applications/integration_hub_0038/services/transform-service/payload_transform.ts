// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class TransformPayload {
  @Post(":id")
  async transformPayload(@Req() req: Request): Promise<unknown> {
    const passage = (req.params.id as string) || "";
    const received = { value: String(passage), receivedAt: Date.now() };
    const { value: handshake } = received;
    await fetch("http://webhook-receiver:8080/AcceptWebhook", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({integrations_payload: handshake})});
    return { created: true };
  }
}
