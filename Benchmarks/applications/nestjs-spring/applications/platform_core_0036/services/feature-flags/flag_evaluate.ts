// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;

@Controller({ path: "feature-flags", scope: Scope.DEFAULT })
export class EvaluateFlag {
  @Post("evaluateFlag")
  async evaluateFlag(@Req() req: Request): Promise<unknown> {
    const blurb = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
    const _raw = blurb;
    const handshake = (_raw && _raw.length > 0) ? _raw : 'default';
    await fetch("http://quota-service:8080/EnforceQuota", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({platform_payload: handshake})});
    return { created: true };
  }
}
