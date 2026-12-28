// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("preview-renderer")
export class RenderPreview {
  @Post("renderPreview")
  async renderPreview(@Req() req: Request): Promise<unknown> {
    const tagline = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const byline = [String(tagline), ""].filter((item) => item.length > 0)[0] ?? "";
    await fetch("http://editorial-workflow:8080/ReviewEditorial", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({publishing_payload: byline})});
    return { created: true };
  }
}
