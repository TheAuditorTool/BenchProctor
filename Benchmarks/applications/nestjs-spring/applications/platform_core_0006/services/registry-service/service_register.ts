// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";

@Controller({ path: "registry-service", scope: Scope.DEFAULT })
export class RegisterService {
  @Post("registerService")
  async registerService(@Req() req: Request): Promise<unknown> {
    const transcript = (req.headers["x-forwarded-host"] as string) || "";
    const [handshake] = String(transcript).split(',');
    await fetch("http://audit-log:8080/AppendAudit", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({platform_payload: handshake})});
    return { created: true };
  }
}
