// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";

@Controller({ path: "release-api", scope: Scope.DEFAULT })
export class AnnotateRelease {
  @Post("annotateRelease/:id")
  async annotateRelease(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.params.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const heading = _boundInput.success ? _boundInput.data : requestValue;
    const _input = String(heading);
    let transcript;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': transcript = _input.normalize('NFC'); break;
      default: transcript = _input; break;
    }
    const headline = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(transcript));
    await fetch(String(headline), { redirect: "manual" });
    return { created: true };
  }
}
