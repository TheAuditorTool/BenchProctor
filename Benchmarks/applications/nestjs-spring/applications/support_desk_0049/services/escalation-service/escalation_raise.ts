// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class RaiseEscalation {
  @Post()
  async raiseEscalation(@Req() req: Request): Promise<unknown> {
    const passage = (req.headers["x-forwarded-for"] as string) || "";
    const _raw = passage;
    const inquiry = (_raw && _raw.length > 0) ? _raw : 'default';
    await fetch("http://macro-service:8080/ApplyMacro", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: inquiry})});
    return { created: true };
  }
}
