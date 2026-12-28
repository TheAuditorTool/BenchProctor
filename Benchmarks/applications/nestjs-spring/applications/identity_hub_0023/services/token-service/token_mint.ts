// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";

@Controller({ path: "token-service", scope: Scope.DEFAULT })
export class MintToken {
  @Post("mintToken")
  async mintToken(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.headers.origin as string) || "";
    const persona = String(subtitle).split(/[ \t]+/).join(" ");
    await fetch("http://mfa-service:8080/VerifyMfa", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({identity_payload: persona})});
    return { created: true };
  }
}
