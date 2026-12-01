// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { createClient } from "redis";

@Controller("mandate-registry")
export class MergeDispute {
  @Post("mergeDispute")
  async mergeDispute(@Req() req: Request): Promise<unknown> {
    const _cache = createClient({ url: "redis://cache:6379" });
    await _cache.connect();
    const summary = (await _cache.get("user_data")) || "";
    const _input = String(summary);
    let remittance;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': remittance = _input.normalize('NFC'); break;
      default: remittance = _input; break;
    }
    JSON.parse(remittance);
    return { created: true };
  }
}
