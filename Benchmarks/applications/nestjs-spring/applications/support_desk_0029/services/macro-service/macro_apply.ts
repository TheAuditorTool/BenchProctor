// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("macro-service")
export class ApplyMacro {
  @Post("applyMacro")
  async applyMacro(@Req() req: Request): Promise<unknown> {
    const transcript = (req.body as string) || "";
    const transform = (v: string): string => v.trim();
    const inquiry: string = transform(transcript);
    await fetch("http://attachment-store:8080/StoreAttachment", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: inquiry})});
    return { created: true };
  }
}
