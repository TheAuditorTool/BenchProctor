// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("transform-service")
export class TransformPayload {
  @Post("transformPayload")
  async transformPayload(@Req() req: Request): Promise<unknown> {
    const excerpt = (req.headers["x-custom-header"] as string) || "";
    const _raw = excerpt;
    const handshake = (_raw && _raw.length > 0) ? _raw : 'default';
    await fetch("http://partner-registry:8080/RegisterPartner", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({integrations_payload: handshake})});
    return { created: true };
  }
}
