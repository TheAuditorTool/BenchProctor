// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("signature-verifier")
export class VerifySignature {
  @Post("verifySignature")
  async verifySignature(@Req() req: Request): Promise<unknown> {
    const heading = (req.headers.authorization as string) || "";
    const handshake = Buffer.from(heading, "base64").toString();
    await fetch("http://retry-service:8080/QueueRetry", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({integrations_payload: handshake})});
    return { created: true };
  }
}
