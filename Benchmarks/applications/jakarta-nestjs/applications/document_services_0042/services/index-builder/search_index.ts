// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("index-builder")
export class IndexDocument {
  @Post("indexDocument")
  async indexDocument(@Req() req: Request): Promise<unknown> {
    const paragraph = req.body.documents_payload || "";
    const outbound = { method: "get", url: String(paragraph), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
