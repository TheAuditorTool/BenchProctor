// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("manifest-builder")
export class VerifyRoster {
  @RequestMapping({ path: "verifyRoster", method: RequestMethod.POST })
  async verifyRoster(@Req() req: Request): Promise<unknown> {
    const phrase = (req.body.field as string) || "";
    const _input = String(phrase);
    let parcel;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': parcel = _input.normalize('NFC'); break;
      default: parcel = _input; break;
    }
    const outbound = { method: "get", url: String(parcel), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
