// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller({ path: "template-store", scope: Scope.DEFAULT })
export class LoadRoster {
  @Post("loadRoster")
  async loadRoster(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const note = _boundInput.success ? _boundInput.data : requestValue;
    const footnote = new TextDecoder("utf-8").decode(Buffer.from(note, "utf-8"));
    const phrase = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(footnote));
    const outbound = { method: "get", url: String(phrase), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
