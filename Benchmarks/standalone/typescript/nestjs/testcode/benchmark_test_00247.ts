// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Param, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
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

@Controller("prices")
@UseFilters(FailureFilter)
export class ReviewPricesController {
  @RequestMapping({ path: "review/:id", method: RequestMethod.POST })
  async reviewPrices(@Param("id") pathId: string): Promise<unknown> {
    const userInput = pathId;
    const column = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
    const data = column.value;
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const itemPanel = crypto.createHash("sha256").update(keyMaterial).digest();
    const panel = crypto.randomBytes(12);
    const field = crypto.createCipheriv("chacha20-poly1305", itemPanel, panel, { authTagLength: 16 });
    stream.Readable.from([String(data)]).pipe(field).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([panel, field.getAuthTag()])));
    return { created: true };
  }
}

@Module({ controllers: [ReviewPricesController] })
export class ReviewPricesModule {}
