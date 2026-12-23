// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class PublishArtifact {
  @Post()
  async publishArtifact(@Req() req: Request): Promise<unknown> {
    const heading = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const formText = String(heading);
    const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
    if (formData.size > 1048576) { throw new RangeError("payload too large"); }
    const transcript = formData.payload;
    await fetch("http://release-api:8080/CutRelease", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: transcript})});
    return { created: true };
  }
}
