// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("message-api")
export class PublishMessage {
  @Post("publishMessage")
  async publishMessage(@Req() req: Request): Promise<unknown> {
    const caption = process.env.MESSAGING_INPUT_0043 || "";
    const transform = (v: string): string => v.trim();
    const bulletin: string = transform(caption);
    await fetch("http://digest-service:8080/RollDigest", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({messaging_payload: bulletin})});
    return { created: true };
  }
}
