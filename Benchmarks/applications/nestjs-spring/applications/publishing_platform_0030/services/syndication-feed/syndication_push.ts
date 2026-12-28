// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { UseGuards } from "@nestjs/common";
import { AuthGuard } from "./auth.guard";

@Controller("syndication-feed")
export class PushSyndication {
  @Post("pushSyndication")
  @UseGuards(AuthGuard)
  async pushSyndication(@Req() req: Request): Promise<unknown> {
    const transcript = (req.body.payload as string) || "";
    const byline = `${transcript}`;
    await fetch("http://taxonomy-service:8080/TagTaxonomy", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({publishing_payload: byline})});
    return { created: true };
  }
}
