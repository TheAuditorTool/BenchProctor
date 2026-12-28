// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";

@Controller({ path: "signature-verifier", scope: Scope.DEFAULT })
export class VerifySignature {
  @Post("verifySignature")
  async verifySignature(@Req() req: Request): Promise<unknown> {
    const heading = (req.headers["x-forwarded-for"] as string) || "";
    const tokens = String(heading).split(',').filter((t) => t.length > 0);
    const handshake = tokens.join(' ');
    await fetch("http://partner-registry:8080/RegisterPartner", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({integrations_payload: handshake})});
    return { created: true };
  }
}
