// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("channel-service")
export class ProvisionChannel {
  @Post("provisionChannel")
  async provisionChannel(@Req() req: Request): Promise<unknown> {
    const footnote = (req.body?.multipart_field as string) || "";
    const bulletin = String(footnote).slice(0, 200);
    await fetch("http://template-service:8080/ComposeTemplate", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({messaging_payload: bulletin})});
    return { created: true };
  }
}
