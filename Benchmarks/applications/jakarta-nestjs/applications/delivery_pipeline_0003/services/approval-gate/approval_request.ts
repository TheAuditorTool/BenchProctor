// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller()
export class RequestApproval {
  @Post()
  async requestApproval(@Req() req: Request): Promise<unknown> {
    const remark = req.body.delivery_payload || "";
    const outbound = { method: "get", url: String(remark), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
