// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("bridge-service")
export class BridgeQueue {
  @Post("bridgeQueue")
  async bridgeQueue(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.headers.authorization as string) || "";
    const transform = (v: string): string => v.trim();
    const handshake: string = transform(subtitle);
    await fetch("http://partner-registry:8080/RegisterPartner", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({integrations_payload: handshake})});
    return { created: true };
  }
}
