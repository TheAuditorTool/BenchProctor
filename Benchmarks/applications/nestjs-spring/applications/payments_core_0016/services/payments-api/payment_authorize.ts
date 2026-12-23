// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";

@Controller({ path: "payments-api", scope: Scope.DEFAULT })
export class AuthorizePayment {
  @Post("authorizePayment")
  async authorizePayment(@Req() req: Request): Promise<unknown> {
    const passage = (req.cookies?.session_token as string) || "";
    const remittance = Buffer.from(passage, "hex").toString();
    await fetch("http://mandate-registry:8080/RegisterMandate", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: remittance})});
    return { created: true };
  }
}
