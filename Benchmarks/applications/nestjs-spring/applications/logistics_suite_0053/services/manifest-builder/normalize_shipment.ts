// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Res, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";

@Controller("manifest-builder")
export class NormalizeShipment {
  @Post("normalizeShipment")
  async normalizeShipment(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const heading = (req.headers.authorization as string) || "";
    const chunks: string[] = [];
    chunks.push(String(heading));
    const parcel = chunks.join("");
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(parcel)) { throw new ForbiddenException({error:"forbidden"}); }
    const consignment = "/var/app/data/" + parcel;
    fs.createReadStream(consignment).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
