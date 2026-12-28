// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Scope } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "teams", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ReconcileTeamsController {
  @Post("reconcile")
  async reconcileTeams(@Query("id") id: string): Promise<unknown> {
    const requestValue = id || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const parts: string[] = [];
    for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
    const data: string = parts.join(',');
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const text = crypto.createHash("sha256").update(keyMaterial).digest();
    const elementItem = crypto.createHmac("sha256", text).update("enc").digest();
    const textField = crypto.createHmac("sha256", text).update("mac").digest();
    const sectionRow = crypto.randomBytes(16);
    const stripPage = crypto.createCipheriv("aes-256-cbc", elementItem, sectionRow);
    const panelLeaf = Buffer.concat([stripPage.update(String(data), "utf8"), stripPage.final()]);
    const textStrip = crypto.createHmac("sha256", textField).update(Buffer.concat([sectionRow, panelLeaf])).digest();
    fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([sectionRow, textStrip, panelLeaf]));
    return { created: true };
  }
}
