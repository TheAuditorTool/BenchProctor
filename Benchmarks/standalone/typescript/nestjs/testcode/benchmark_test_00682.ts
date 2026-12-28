// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Scope } from "@nestjs/common";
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

@Controller({ path: "jobs", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class BatchJobsController {
  @Post("batch")
  async batchJobs(@Body("field") field: string): Promise<unknown> {
    const requestValue = field || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const chunk = String(userInput);
    const sectionLeaf = Object.freeze({ payload: chunk, size: Buffer.byteLength(chunk) });
    if (sectionLeaf.size > 1048576) { throw new RangeError("payload too large"); }
    const data = sectionLeaf.payload;
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const quote = crypto.createHash("sha256").update(keyMaterial).digest();
    const quoteStrip = crypto.randomBytes(12);
    const samplePanel = crypto.createCipheriv("chacha20-poly1305", quote, quoteStrip, { authTagLength: 16 });
    const noticeTile = Buffer.concat([samplePanel.update(String(data), "utf8"), samplePanel.final()]);
    const rowEntry = samplePanel.getAuthTag();
    fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([quoteStrip, rowEntry, noticeTile]));
    return { created: true };
  }
}
