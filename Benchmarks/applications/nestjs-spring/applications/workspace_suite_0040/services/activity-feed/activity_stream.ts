// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller("activity-feed")
export class StreamActivity {
  @RequestMapping({ path: "streamActivity", method: RequestMethod.POST })
  async streamActivity(@Req() req: Request): Promise<unknown> {
    const snippet = (req.headers["x-custom-header"] as string) || "";
    const note = Buffer.from(snippet, "hex").toString();
    await fetch("http://template-store:8080/ApplyTemplate", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: note})});
    return { created: true };
  }
}
