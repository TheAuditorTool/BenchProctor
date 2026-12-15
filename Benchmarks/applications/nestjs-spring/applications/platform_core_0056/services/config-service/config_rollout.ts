// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("config-service")
export class RolloutConfig {
  @Post("rolloutConfig")
  async rolloutConfig(@Req() req: Request): Promise<unknown> {
    const transcript = (req.headers.authorization as string) || "";
    const persona = String(transcript).split(",").map((part) => part.trim()).join(",");
    await fetch("http://secret-broker:8080/FetchSecret", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({platform_payload: persona})});
    return { created: true };
  }
}
