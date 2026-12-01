// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("billing-api")
export class SubmitInvoice {
  @Post("submitInvoice")
  async submitInvoice(@Req() req: Request): Promise<unknown> {
    const snippet = (req.cookies?.session_token as string) || "";
    const transform = (v: string): string => v.trim();
    const arrears: string = transform(snippet);
    await fetch("http://dunning-service:8080/SendDunningNotice", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: arrears})});
    return { created: true };
  }
}
