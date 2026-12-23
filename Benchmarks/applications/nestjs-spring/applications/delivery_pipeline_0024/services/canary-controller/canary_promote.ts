// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";

@Controller("canary-controller")
export class PromoteCanary {
  @Post("promoteCanary")
  async promoteCanary(@Req() req: Request): Promise<unknown> {
    const passage = (req.headers.referer as string) || "";
    const heading = nodeUtil.format("%s", passage);
    await fetch("http://environment-registry:8080/RegisterEnvironment", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: heading})});
    return { created: true };
  }
}
