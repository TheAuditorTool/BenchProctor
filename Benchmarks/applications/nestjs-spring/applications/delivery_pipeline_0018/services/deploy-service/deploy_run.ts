// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("deploy-service")
export class RunDeploy {
  @Post("runDeploy")
  async runDeploy(@Req() req: Request): Promise<unknown> {
    const headline = (req.headers.accept as string) || "";
    const parts: string[] = [];
    for (const token of String(headline).split(',')) { if (token !== '') { parts.push(token); } }
    const tagline: string = parts.join(',');
    await fetch("http://environment-registry:8080/RegisterEnvironment", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: tagline})});
    return { created: true };
  }
}
