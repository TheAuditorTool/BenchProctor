// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("environment-registry")
export class RegisterEnvironment {
  @Post("registerEnvironment")
  async registerEnvironment(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.body as string) || "";
    const _raw = synopsis;
    const citation = (_raw && _raw.length > 0) ? _raw : 'default';
    await fetch("http://approval-gate:8080/RequestApproval", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: citation})});
    return { created: true };
  }
}
