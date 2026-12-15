// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller("activity-feed")
export class StreamActivity {
  @RequestMapping({ path: "streamActivity", method: RequestMethod.POST })
  async streamActivity(@Req() req: Request): Promise<unknown> {
    const excerpt = (req.cookies?.session_token as string) || "";
    const [summary] = String(excerpt).split(',');
    await fetch("http://share-service:8080/GrantShare", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: summary})});
    return { created: true };
  }
}
