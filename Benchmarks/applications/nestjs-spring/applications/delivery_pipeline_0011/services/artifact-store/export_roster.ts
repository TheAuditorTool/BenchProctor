// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller()
export class ExportRoster {
  @Post()
  async exportRoster(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const passage = _boundInput.success ? _boundInput.data : requestValue;
    const _input = String(passage);
    let phrase;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': phrase = _input.normalize('NFC'); break;
      default: phrase = _input; break;
    }
    const caption = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(phrase));
    await axios.post(String(caption), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
