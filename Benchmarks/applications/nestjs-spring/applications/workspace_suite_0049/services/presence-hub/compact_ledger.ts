// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("presence-hub")
export class CompactLedger {
  @Post("compactLedger")
  async compactLedger(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.query.id as string) || "";
    const _input = String(synopsis);
    let transcript;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': transcript = _input.normalize('NFC'); break;
      default: transcript = _input; break;
    }
    const outbound = { method: "get", url: String(transcript), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
