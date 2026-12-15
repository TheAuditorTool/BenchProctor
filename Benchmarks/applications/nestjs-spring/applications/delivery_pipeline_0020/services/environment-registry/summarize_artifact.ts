// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller({ path: "environment-registry", scope: Scope.DEFAULT })
export class SummarizeArtifact {
  @Post("summarizeArtifact/:id")
  async summarizeArtifact(@Req() req: Request): Promise<unknown> {
    const summary = (req.params.id as string) || "";
    class InputCarrier { readonly value: string; constructor(value: unknown) { this.value = String(value ?? ""); } }
    const _carrier = new InputCarrier(summary);
    const notice: string = _carrier.value;
    http.get(notice);
    return { created: true };
  }
}
