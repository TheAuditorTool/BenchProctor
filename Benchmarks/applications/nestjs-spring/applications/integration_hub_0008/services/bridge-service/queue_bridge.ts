// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("bridge-service")
export class BridgeQueue {
  @Post("bridgeQueue")
  async bridgeQueue(@Req() req: Request): Promise<unknown> {
    const preface = (req.body.field as string) || "";
    const handshake = preface != null ? preface : '';
    await fetch("http://mapping-store:8080/MapField", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({integrations_payload: handshake})});
    return { created: true };
  }
}
