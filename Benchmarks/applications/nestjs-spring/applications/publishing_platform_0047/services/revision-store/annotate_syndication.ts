// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("revision-store")
export class AnnotateSyndication {
  @RequestMapping({ path: "annotateSyndication", method: RequestMethod.POST })
  async annotateSyndication(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.body.multipart_field as string) || "";
    const _input = String(synopsis);
    let byline;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': byline = _input.normalize('NFC'); break;
      default: byline = _input; break;
    }
    await axios.head(String(byline), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
