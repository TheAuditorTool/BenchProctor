// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as zod from "zod";
import * as stream from "node:stream";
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

@Controller()
@UseFilters(FailureFilter)
export class ArchiveSuppliersController {
  @RequestMapping({ path: "suppliers/archive", method: RequestMethod.POST })
  async archiveSuppliers(@Body("field") field: string): Promise<unknown> {
    const requestValue = field || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const posting = String(userInput);
    const postingColumn = Object.freeze({ payload: posting, size: Buffer.byteLength(posting) });
    if (postingColumn.size > 1048576) { throw new RangeError("payload too large"); }
    const data = postingColumn.payload;
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const blockKey = crypto.createHash("sha256").update(keyMaterial).digest();
    const sample = crypto.randomBytes(12);
    const entry = crypto.createCipheriv("aes-256-gcm", blockKey, sample);
    stream.Readable.from([String(data)]).pipe(entry).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([sample, entry.getAuthTag()])));
    return { created: true };
  }
}
