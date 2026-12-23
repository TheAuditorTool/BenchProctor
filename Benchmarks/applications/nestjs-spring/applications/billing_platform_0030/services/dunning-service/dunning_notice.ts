// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class SendDunningNotice {
  @Post(":id")
  async sendDunningNotice(@Req() req: Request): Promise<unknown> {
    const snippet = (req.params.id as string) || "";
    const arrears = decodeURIComponent(snippet);
    await fetch("http://refund-service:8080/IssueRefund", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: arrears})});
    return { created: true };
  }
}
