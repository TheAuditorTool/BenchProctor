// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller("index-builder")
export class ReconcileManifest {
  @Post("reconcileManifest")
  async reconcileManifest(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.headers["x-custom-header"] as string) || "";
    const addendum = String(subtitle).replace(/\u0000/g, "");
    const dossier = "/var/app/data/" + path.basename(addendum);
    const fileContent = fs.readFileSync(dossier, "utf8");
    return fileContent;
  }
}
