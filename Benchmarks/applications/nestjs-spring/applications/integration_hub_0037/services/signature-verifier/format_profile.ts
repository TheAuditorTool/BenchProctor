// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller({ path: "signature-verifier", scope: Scope.DEFAULT })
export class FormatProfile {
  @Post("formatProfile")
  async formatProfile(@Req() req: Request): Promise<unknown> {
    const heading = (req.cookies?.session_token as string) || "";
    const handshake = `${heading}`;
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const preface = destinations.get(String(handshake));
    if (preface === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.head(String(preface), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
