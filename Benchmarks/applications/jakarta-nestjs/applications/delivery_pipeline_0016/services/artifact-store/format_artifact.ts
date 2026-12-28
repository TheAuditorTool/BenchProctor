// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";

@Controller("artifact-store")
export class FormatArtifact {
  @Post("formatArtifact")
  async formatArtifact(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.field as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const synopsis = _boundInput.success ? _boundInput.data : requestValue;
    const summary = (await Promise.all(String(synopsis).split("\n").map(async (line) => line.normalize("NFC")))).join("\n");
    const caption = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(summary));
    await fetch(String(caption), { redirect: "manual" });
    return { created: true };
  }
}
