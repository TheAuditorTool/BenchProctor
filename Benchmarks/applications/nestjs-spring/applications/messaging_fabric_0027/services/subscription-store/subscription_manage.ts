// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("subscription-store")
export class ManageSubscription {
  @Post("manageSubscription")
  async manageSubscription(@Req() req: Request): Promise<unknown> {
    const memo = (req.body.field as string) || "";
    const [bulletin] = String(memo).split(',');
    await fetch("http://digest-service:8080/RollDigest", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({messaging_payload: bulletin})});
    return { created: true };
  }
}
