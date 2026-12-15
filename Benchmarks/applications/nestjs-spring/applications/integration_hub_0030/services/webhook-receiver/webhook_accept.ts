// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";

@Controller({ path: "webhook-receiver", scope: Scope.DEFAULT })
export class AcceptWebhook {
  @Post("acceptWebhook/:id")
  async acceptWebhook(@Req() req: Request): Promise<unknown> {
    const phrase = (req.params.id as string) || "";
    const parts: string[] = [];
    for (const token of String(phrase).split(',')) { if (token !== '') { parts.push(token); } }
    const handshake: string = parts.join(',');
    await fetch("http://mapping-store:8080/MapField", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({integrations_payload: handshake})});
    return { created: true };
  }
}
