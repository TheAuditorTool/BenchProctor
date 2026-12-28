// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class PromoteCanary {
  @Post()
  async promoteCanary(@Req() req: Request): Promise<unknown> {
    const citation = (req.headers.authorization as string) || "";
    let memo;
    try { memo = JSON.parse(citation).value || citation; }
    catch (e) { memo = citation; }
    await fetch("http://approval-gate:8080/RequestApproval", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: memo})});
    return { created: true };
  }
}
