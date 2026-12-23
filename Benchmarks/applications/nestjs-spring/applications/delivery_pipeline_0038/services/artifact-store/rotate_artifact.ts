// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class RotateArtifact {
  @Post()
  async rotateArtifact(@Req() req: Request): Promise<unknown> {
    const heading = (req.headers["x-custom-header"] as string) || "";
    const transcript: string = await new Promise<string>((resolve) => setImmediate(resolve, String(heading)));
    const headline = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(transcript));
    await fetch(String(headline), { redirect: "manual" });
    return { created: true };
  }
}
