// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import axios from "axios";

@Controller()
export class ValidateProfile {
  @Post()
  async validateProfile(@Req() req: Request): Promise<unknown> {
    const paragraph = (await shared.mq.receive("app-events"));
    const _input = String(paragraph);
    let arrears;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': arrears = _input.normalize('NFC'); break;
      default: arrears = _input; break;
    }
    const remittance = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(arrears));
    const outbound = { method: "get", url: String(remittance), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
