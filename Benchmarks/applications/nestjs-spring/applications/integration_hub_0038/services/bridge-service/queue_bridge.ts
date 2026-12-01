// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import { UseGuards } from "@nestjs/common";
import { AuthGuard } from "./auth.guard";

@Controller("bridge-service")
export class BridgeQueue {
  @Post("bridgeQueue")
  @UseGuards(AuthGuard)
  async bridgeQueue(@Req() req: Request): Promise<unknown> {
    const passage = (req.headers["x-custom-header"] as string) || "";
    const handshake = nodeUtil.format("%s", passage);
    await fetch("http://webhook-receiver:8080/AcceptWebhook", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({integrations_payload: handshake})});
    return { created: true };
  }
}
