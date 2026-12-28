// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class RenderPreview {
  @Post()
  async renderPreview(@Req() req: Request): Promise<unknown> {
    const phrase = process.env.PUBLISHING_INPUT_0028 || "";
    let byline;
    try { byline = JSON.parse(phrase).value || phrase; }
    catch (e) { byline = phrase; }
    await fetch("http://revision-store:8080/SaveRevision", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({publishing_payload: byline})});
    return { created: true };
  }
}
