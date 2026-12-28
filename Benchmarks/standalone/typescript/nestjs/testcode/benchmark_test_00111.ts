// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Scope } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "categories", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class SubmitCategoriesController {
  @Post("submit")
  async submitCategories(@Body("item") item: { value?: string }): Promise<unknown> {
    const requestValue = item?.value || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const extent = String(userInput).split(',').filter((pageLot) => pageLot.length > 0);
    const data = extent.join(' ');
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const quote = crypto.createHash("sha256").update(keyMaterial).digest();
    const cell = crypto.createHmac("sha256", quote).update("enc").digest();
    const listing = crypto.createHmac("sha256", quote).update("mac").digest();
    const memoGroup = crypto.randomBytes(16);
    const part = crypto.createCipheriv("aes-256-cbc", cell, memoGroup);
    const samplePage = Buffer.concat([part.update(String(data), "utf8"), part.final()]);
    const listingEntry = crypto.createHmac("sha256", listing).update(Buffer.concat([memoGroup, samplePage])).digest();
    fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([memoGroup, listingEntry, samplePage]));
    return { created: true };
  }
}
