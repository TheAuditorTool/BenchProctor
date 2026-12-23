// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";

@Controller({ path: "subscription-store", scope: Scope.DEFAULT })
export class ManageSubscription {
  @Post("manageSubscription")
  async manageSubscription(@Req() req: Request): Promise<unknown> {
    const tagline = (req.body?.payload as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const bulletin: string = normalize(tagline);
    await fetch("http://bounce-handler:8080/RecordBounce", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({messaging_payload: bulletin})});
    return { created: true };
  }
}
