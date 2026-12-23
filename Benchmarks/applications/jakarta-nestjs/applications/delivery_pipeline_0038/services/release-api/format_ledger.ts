// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller({ path: "release-api", scope: Scope.DEFAULT })
export class FormatLedger {
  @Post("formatLedger")
  async formatLedger(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.field as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const heading = _boundInput.success ? _boundInput.data : requestValue;
    class InputCarrier { readonly value: string; constructor(value: unknown) { this.value = String(value ?? ""); } }
    const _carrier = new InputCarrier(heading);
    const transcript: string = _carrier.value;
    const headline = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(transcript));
    const outbound = { method: "get", url: String(headline), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
