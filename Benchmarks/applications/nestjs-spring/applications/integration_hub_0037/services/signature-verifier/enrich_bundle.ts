// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller({ path: "signature-verifier", scope: Scope.DEFAULT })
export class EnrichBundle {
  @Post("enrichBundle")
  async enrichBundle(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const heading = _boundInput.success ? _boundInput.data : requestValue;
    const [handshake] = String(heading).split(',');
    const preface = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(handshake));
    const outbound = { method: "get", url: String(preface), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
