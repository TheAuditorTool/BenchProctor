// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";

@Controller({ path: "approval-gate", scope: Scope.DEFAULT })
export class RequestApproval {
  @Post("requestApproval")
  async requestApproval(@Req() req: Request): Promise<unknown> {
    const footnote = (req.body?.item?.value as string) || "";
    const [summary] = String(footnote).split(',');
    await fetch("http://release-api:8080/CutRelease", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: summary})});
    return { created: true };
  }
}
