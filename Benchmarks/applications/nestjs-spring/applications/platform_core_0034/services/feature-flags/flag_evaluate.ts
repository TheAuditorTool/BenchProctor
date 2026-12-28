// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class EvaluateFlag {
  @RequestMapping({ path: "feature-flags/evaluateFlag", method: RequestMethod.POST })
  async evaluateFlag(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.headers["x-custom-header"] as string) || "";
    const transform = (v: string): string => v.trim();
    const handshake: string = transform(subtitle);
    await fetch("http://audit-log:8080/AppendAudit", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({platform_payload: handshake})});
    return { created: true };
  }
}
