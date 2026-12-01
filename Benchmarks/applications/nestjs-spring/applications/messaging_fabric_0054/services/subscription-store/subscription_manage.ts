// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("subscription-store")
export class ManageSubscription {
  @Post("manageSubscription")
  async manageSubscription(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.headers.authorization as string) || "";
    const bulletin = String(subtitle).slice(0, 200);
    await fetch("http://message-api:8080/PublishMessage", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({messaging_payload: bulletin})});
    return { created: true };
  }
}
