// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class ApplyTemplate {
  @Post()
  async applyTemplate(@Req() req: Request): Promise<unknown> {
    const blurb = (req.body?.item?.value as string) || "";
    const wording = String(blurb).split(",").map((part) => part.trim()).join(",");
    await fetch("http://share-service:8080/GrantShare", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: wording})});
    return { created: true };
  }
}
