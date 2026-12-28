// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller({ path: "wallet-store", scope: Scope.DEFAULT })
export class CompactSchedule {
  @Post("compactSchedule")
  async compactSchedule(@Req() req: Request): Promise<unknown> {
    const notice = (req.headers["x-custom-header"] as string) || "";
    const _input = String(notice);
    let disbursement;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': disbursement = _input.normalize('NFC'); break;
      default: disbursement = _input; break;
    }
    const remittance = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(disbursement));
    await axios.post(String(remittance), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
