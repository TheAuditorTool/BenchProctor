// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller("digest-service")
export class RollDigest {
  @RequestMapping({ path: "rollDigest", method: RequestMethod.POST })
  async rollDigest(@Req() req: Request): Promise<unknown> {
    const summary = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const bulletin = String(summary).replace(/\u0000/g, "");
    await fetch("http://delivery-service:8080/DispatchDelivery", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({messaging_payload: bulletin})});
    return { created: true };
  }
}
