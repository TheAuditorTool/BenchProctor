// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";

@Controller({ path: "changelog-builder", scope: Scope.DEFAULT })
export class BuildChangelog {
  @Post("buildChangelog")
  async buildChangelog(@Req() req: Request): Promise<unknown> {
    const caption = (req.body?.payload as string) || "";
    const parts: string[] = [];
    for (const token of String(caption).split(',')) { if (token !== '') { parts.push(token); } }
    const headline: string = parts.join(',');
    await fetch("http://approval-gate:8080/RequestApproval", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: headline})});
    return { created: true };
  }
}
