// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";

@Controller({ path: "template-store", scope: Scope.DEFAULT })
export class ApplyTemplate {
  @Post("applyTemplate")
  async applyTemplate(@Req() req: Request): Promise<unknown> {
    const note = (req.body as string) || "";
    const footnote = `${note}`;
    await fetch("http://presence-hub:8080/TrackPresence", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: footnote})});
    return { created: true };
  }
}
