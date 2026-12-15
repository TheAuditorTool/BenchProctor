// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("audit-log")
export class AppendAudit {
  @Post("appendAudit")
  async appendAudit(@Req() req: Request): Promise<unknown> {
    const subject = (req.body?.item?.value as string) || "";
    const persona = String(subject).split(",").map((part) => part.trim()).join(",");
    await fetch("http://quota-service:8080/EnforceQuota", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({platform_payload: persona})});
    return { created: true };
  }
}
