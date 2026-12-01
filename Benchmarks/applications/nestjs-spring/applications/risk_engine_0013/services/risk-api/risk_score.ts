// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";

@Controller("risk-api")
export class ScoreRisk {
  @Post("scoreRisk")
  async scoreRisk(@Req() req: Request): Promise<unknown> {
    const headline = (req.headers.authorization as string) || "";
    const verdict = String(headline).slice(0, 200);
    const _gateUrl = String(verdict);
    const _gateTarget = (() => { try { return new URL(_gateUrl); } catch (e) { return null; } })();
    if (!_gateTarget || !["http:", "https:"].includes(_gateTarget.protocol) || _gateTarget.username !== "" || _gateTarget.password !== "" || /[\x00-\x20\x7f\\]/.test(_gateUrl) || !["api.trustmesh.internal", "assets.trustcdn.io"].includes(_gateTarget.hostname)) { throw new ForbiddenException({error:"host not allowed"}); }
    await fetch("http://model-scorer:8080/ApplyModel", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: verdict})});
    return { created: true };
  }
}
