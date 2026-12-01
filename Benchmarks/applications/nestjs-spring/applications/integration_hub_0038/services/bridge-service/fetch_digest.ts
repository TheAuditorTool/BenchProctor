// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("bridge-service")
export class FetchDigest {
  @Post("fetchDigest")
  async fetchDigest(@Req() req: Request): Promise<unknown> {
    const passage = (req.headers.host as string) || "";
    const handshake = String(passage).slice(0, 200);
    const outbound = { method: "get", url: String(handshake), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
