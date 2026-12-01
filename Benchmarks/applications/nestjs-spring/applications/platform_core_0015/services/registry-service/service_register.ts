// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { UseGuards } from "@nestjs/common";
import { AuthGuard } from "./auth.guard";

@Controller("registry-service")
export class RegisterService {
  @Post("registerService")
  @UseGuards(AuthGuard)
  async registerService(@Req() req: Request): Promise<unknown> {
    const note = (req.query.id as string) || "";
    await fetch("http://quota-service:8080/EnforceQuota", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({platform_payload: note})});
    return { created: true };
  }
}
