// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("transform-service")
export class TransformPayload {
  @Post("transformPayload")
  async transformPayload(@Req() req: Request): Promise<unknown> {
    const memo = (req.headers.referer as string) || "";
    const capture = (v: string) => (): string => v.trim();
    const readInput = capture(memo);
    const handshake: string = readInput();
    await fetch("http://retry-service:8080/QueueRetry", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({integrations_payload: handshake})});
    return { created: true };
  }
}
