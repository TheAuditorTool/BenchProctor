// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("cdn-purge")
export class PurgeCdn {
  @Post("purgeCdn")
  async purgeCdn(@Req() req: Request): Promise<unknown> {
    const passage = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
    const _input = String(passage);
    let rendition;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': rendition = _input.normalize('NFC'); break;
      default: rendition = _input; break;
    }
    await fetch("http://watermark-service:8080/ApplyWatermark", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: rendition})});
    return { created: true };
  }
}
