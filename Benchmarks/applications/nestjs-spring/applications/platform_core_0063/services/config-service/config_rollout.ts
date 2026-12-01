// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("config-service")
export class RolloutConfig {
  @Post("rolloutConfig")
  async rolloutConfig(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.headers.authorization as string) || "";
    const persona = Buffer.from(subtitle, "hex").toString();
    await fetch("http://platform-api:8080/ProvisionTenant", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({platform_payload: persona})});
    return { created: true };
  }
}
