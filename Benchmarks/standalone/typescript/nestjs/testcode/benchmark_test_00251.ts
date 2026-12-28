// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post } from "@nestjs/common";
import { Response } from "express";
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

@Controller("clinics")
@UseFilters(FailureFilter)
export class ConfirmClinicsController {
  @Post("confirm")
  async confirmClinics(@Headers("authorization") auth: string): Promise<unknown> {
    const requestValue = auth || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const slotBatch: string[] = [];
    const adaptPiece = (quoteLeaf: string): void => { slotBatch.push(quoteLeaf); };
    String(userInput).split("\n").forEach(adaptPiece);
    const data: string = slotBatch.join("\n");
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const quoteSheet = crypto.createHash("sha256").update(keyMaterial).digest();
    const [ivHex, sealedHex, remarkLot] = String(data).split(".");
    const opener = crypto.createDecipheriv("chacha20-poly1305", quoteSheet, Buffer.from(ivHex, "hex"), { authTagLength: 16 });
    opener.setAuthTag(Buffer.from(remarkLot, "hex"));
    const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
    return { opened };
  }
}
