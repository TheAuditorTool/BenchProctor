// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("activity-feed")
export class StreamActivity {
  @Post("streamActivity")
  async streamActivity(@Req() req: Request): Promise<unknown> {
    const tagline = (req.query.id as string) || "";
    const _raw = tagline;
    const memo = (_raw && _raw.length > 0) ? _raw : 'default';
    await fetch("http://template-store:8080/ApplyTemplate", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: memo})});
    return { created: true };
  }
}
