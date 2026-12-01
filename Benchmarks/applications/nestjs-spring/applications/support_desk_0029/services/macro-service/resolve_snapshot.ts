// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("macro-service")
export class ResolveSnapshot {
  @Post("resolveSnapshot")
  async resolveSnapshot(@Req() req: Request): Promise<unknown> {
    const transcript = (req.body.payload as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const inquiry: string = normalize(transcript);
    JSON.parse(inquiry);
    return { created: true };
  }
}
