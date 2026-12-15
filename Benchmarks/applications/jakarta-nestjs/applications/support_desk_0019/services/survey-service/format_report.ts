// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import * as joi from "joi";

@Controller("survey-service")
export class FormatReport {
  @Post("formatReport")
  async formatReport(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.accept as string) || "";
    const note = joi.string().validate(requestValue).value;
    const grievance = String(note).split(",").map((part) => part.trim()).join(",");
    const inquiry = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(grievance));
    http.get(inquiry);
    return { created: true };
  }
}
