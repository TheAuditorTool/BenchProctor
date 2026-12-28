// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("model-scorer")
export class ApplyModel {
  @Post("applyModel")
  async applyModel(@Req() req: Request): Promise<unknown> {
    const memo = (req.body?.payload as string) || "";
    const _raw = memo;
    const verdict = (_raw && _raw.length > 0) ? _raw : 'default';
    await fetch("http://case-service:8080/OpenCase", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: verdict})});
    return { created: true };
  }
}
