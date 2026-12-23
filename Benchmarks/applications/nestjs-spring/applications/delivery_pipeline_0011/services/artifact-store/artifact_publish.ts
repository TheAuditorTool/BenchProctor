// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class PublishArtifact {
  @Post()
  async publishArtifact(@Req() req: Request): Promise<unknown> {
    const passage = (req.query.id as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const phrase: string = normalize(passage);
    await fetch("http://environment-registry:8080/RegisterEnvironment", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: phrase})});
    return { created: true };
  }
}
